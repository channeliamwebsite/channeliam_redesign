import type {
  NewsArticle,
  NewsCategorySlug,
  WordPressPostRaw,
} from '../types/news';

const ENTITY_MAP: Record<string, string> = {
  '&amp;': '&',
  '&lt;': '<',
  '&gt;': '>',
  '&quot;': '"',
  '&#39;': "'",
  '&#039;': "'",
  '&#8217;': '’',
  '&#8216;': '‘',
  '&#8220;': '“',
  '&#8221;': '”',
  '&#8211;': '–',
  '&#8212;': '—',
  '&ndash;': '–',
  '&mdash;': '—',
  '&nbsp;': ' ',
  '&hellip;': '…',
};

export function stripHtmlAndDecode(rawHtml: string): string {
  if (!rawHtml) return '';
  const withoutTags = rawHtml.replace(/<[^>]*>/g, ' ');
  const decoded = withoutTags.replace(
    /&(?:amp|lt|gt|quot|nbsp|hellip|ndash|mdash|#0?39|#8216|#8217|#8220|#8221|#8211|#8212);/g,
    (entity) => ENTITY_MAP[entity] ?? entity
  );
  return decoded.replace(/\s+/g, ' ').trim();
}

export function calculateReadingTimeMinutes(text: string): number {
  const cleaned = stripHtmlAndDecode(text);
  if (!cleaned) return 1;
  const wordCount = cleaned.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(wordCount / 200));
}

const MONTH_ABBR = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

export function formatEditorialDate(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return isoDate;
  }
  const day = parsed.getUTCDate();
  const month = MONTH_ABBR[parsed.getUTCMonth()];
  const year = parsed.getUTCFullYear();
  return `${day} ${month} ${year}`;
}

export function mapCategoryToSlug(
  categoryName: string,
  rawSlug?: string,
  contextText = ''
): NewsCategorySlug {
  const normalized = `${categoryName} ${rawSlug ?? ''}`.toLowerCase();
  if (normalized.includes('startup') || normalized.includes('funding') || normalized.includes('edutech')) {
    return 'startups';
  }
  if (normalized.includes('economy') || normalized.includes('macro') || normalized.includes('trade')) {
    return 'economy';
  }
  if (
    normalized.includes('tech') ||
    normalized.includes('innovation') ||
    normalized.includes('ai') ||
    normalized.includes('ev') ||
    normalized.includes('auto')
  ) {
    return 'tech-innovation';
  }
  if (normalized.includes('leader') || normalized.includes('founder') || normalized.includes('entrepreneur')) {
    return 'leadership';
  }
  if (normalized.includes('business') || normalized.includes('corporate')) {
    return 'business';
  }

  // Classify generic "News Update" articles using headline/excerpt context so section tabs stay meaningful
  const ctx = contextText;
  if (ctx) {
    if (/\b(startups?|byju'?s|aakash|seed round|series [a-d]|venture capital|accelerator)\b/i.test(ctx)) {
      return 'startups';
    }
    if (/\b(philanthrop\w*|buffett|leadership|chief executive|founder|chairperson)\b/i.test(ctx)) {
      return 'leadership';
    }
    if (/\b(economy|trade|exports?|imports?|billion|gdp|fiscal|tariff|aviation)\b/i.test(ctx)) {
      return 'economy';
    }
    if (/\b(airlines?|stake|investment|capital injection|facility|manufacturing|adani|tata|rolls out)\b/i.test(ctx)) {
      return 'business';
    }
    if (/\b(ai|artificial intelligence|tech|technology|digital|software|ev|electric vehicle|armoured|missile|robotics)\b/i.test(ctx)) {
      return 'tech-innovation';
    }
  }

  return 'news';
}

const SLUG_TO_DISPLAY: Record<NewsCategorySlug, string> = {
  all: 'News',
  news: 'News Update',
  business: 'Business',
  economy: 'Economy',
  startups: 'Startups',
  'tech-innovation': 'Tech & Innovation',
  leadership: 'Leadership',
};

export function transformWordPressPost(
  post: WordPressPostRaw,
  fallbackImage: string
): NewsArticle {
  const title = stripHtmlAndDecode(post.title?.rendered ?? 'Untitled Story');
  const rawExcerpt = stripHtmlAndDecode(post.excerpt?.rendered ?? '');
  const excerpt =
    rawExcerpt.length > 175
      ? `${rawExcerpt.slice(0, 172).trimEnd()}…`
      : rawExcerpt;

  const media = post._embedded?.['wp:featuredmedia']?.[0];
  const featuredImage = media?.source_url || fallbackImage;
  const imageAlt = media?.alt_text?.trim() || title;

  const terms = post._embedded?.['wp:term']?.[0] ?? [];
  const primaryTerm = terms[0];
  const rawCategory = primaryTerm?.name
    ? stripHtmlAndDecode(primaryTerm.name)
    : 'News Update';
  const categorySlug = mapCategoryToSlug(
    rawCategory,
    primaryTerm?.slug,
    `${title} ${rawExcerpt}`
  );
  const category =
    rawCategory.toLowerCase() === 'news update' && categorySlug !== 'news'
      ? SLUG_TO_DISPLAY[categorySlug]
      : rawCategory;

  const authorName =
    post._embedded?.author?.[0]?.name?.trim() || 'Channeliam Editorial';

  const bodyForReadingTime = post.content?.rendered || rawExcerpt || title;
  const readingTimeMinutes = calculateReadingTimeMinutes(bodyForReadingTime);

  return {
    id: post.id,
    title,
    excerpt,
    url: post.link || 'https://en.channeliam.com/',
    featuredImage,
    imageAlt,
    category,
    categorySlug,
    publishedAt: post.date,
    formattedDate: formatEditorialDate(post.date),
    readingTimeMinutes,
    authorName,
  };
}

export function filterArticles(
  articles: NewsArticle[],
  category: NewsCategorySlug,
  searchQuery: string
): NewsArticle[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return articles.filter((article) => {
    const matchesCategory =
      category === 'all' ||
      category === 'news' ||
      article.categorySlug === category;

    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;

    return (
      article.title.toLowerCase().includes(normalizedQuery) ||
      article.excerpt.toLowerCase().includes(normalizedQuery) ||
      article.category.toLowerCase().includes(normalizedQuery) ||
      article.authorName.toLowerCase().includes(normalizedQuery)
    );
  });
}

export function isCacheFresh(
  fetchedAt: number,
  now: number,
  ttlMs: number
): boolean {
  if (fetchedAt <= 0 || ttlMs <= 0) return false;
  return now - fetchedAt < ttlMs;
}
