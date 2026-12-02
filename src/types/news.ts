export type LanguageCode = 'en' | 'ml' | 'ta' | 'hi';

export interface LanguageOption {
  code: LanguageCode;
  label: string;
  nativeLabel: string;
  editionUrl: string;
}

export type NewsCategorySlug =
  | 'all'
  | 'news'
  | 'business'
  | 'economy'
  | 'startups'
  | 'tech-innovation'
  | 'leadership';

export interface NewsArticle {
  id: number | string;
  title: string;
  excerpt: string;
  url: string;
  featuredImage: string;
  imageAlt: string;
  category: string;
  categorySlug: NewsCategorySlug;
  publishedAt: string;
  formattedDate: string;
  readingTimeMinutes: number;
  authorName: string;
  isFeatured?: boolean;
}

export interface WordPressPostRaw {
  id: number;
  date: string;
  link: string;
  title: {
    rendered: string;
  };
  excerpt: {
    rendered: string;
  };
  content?: {
    rendered: string;
  };
  _embedded?: {
    'wp:featuredmedia'?: Array<{
      source_url?: string;
      alt_text?: string;
    }>;
    'wp:term'?: Array<
      Array<{
        id: number;
        name: string;
        slug: string;
        taxonomy?: string;
      }>
    >;
    author?: Array<{
      name?: string;
    }>;
  };
}

export interface NewsServiceResult {
  articles: NewsArticle[];
  source: 'wordpress-api' | 'cached' | 'editorial-fallback';
  fetchedAt: number;
  errorMessage?: string;
}

export interface FlagshipInitiative {
  id: string;
  brand: string;
  kicker: string;
  description: string;
  ctaLabel: string;
  url: string;
  isUrlConfigurable?: boolean;
  image: string;
  imageAlt: string;
  accentLabel: string;
}

export interface VideoStory {
  id: string;
  title: string;
  category: string;
  duration: string;
  publishedDate: string;
  thumbnail: string;
  thumbnailAlt: string;
  summary: string;
  speaker: string;
  videoUrl: string;
}

export interface UpcomingEvent {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  location: string;
  venue: string;
  category: string;
  description: string;
  ctaLabel: string;
  registrationUrl: string;
  isUrlConfigurable?: boolean;
  bannerImage: string;
  bannerAlt: string;
}

export interface NavigationDropdownItem {
  label: string;
  href: string;
  categoryFilter?: NewsCategorySlug;
  description?: string;
}

export interface NavigationItem {
  id: string;
  label: string;
  href: string;
  categoryFilter?: NewsCategorySlug;
  dropdown?: NavigationDropdownItem[];
}
