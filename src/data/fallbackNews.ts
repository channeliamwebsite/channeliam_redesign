import type { NewsArticle } from '../types/news';

/**
 * Snapshot of real Channeliam English articles from
 * https://en.channeliam.com/wp-json/wp/v2/posts?per_page=10&_embed
 * Used only as an offline/network fallback while preserving real headlines,
 * featured images, excerpts, dates, and original English article URLs.
 */
export const FALLBACK_NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 127768,
    title: 'Where Warren Buffett’s Fortune Could Go After Him',
    excerpt:
      'Warren Buffett’s philanthropic legacy is set to enter a new phase, with his three children expected to take responsibility for distributing the bulk of his remaining fortune through a charitable trust.',
    url: 'https://en.channeliam.com/2026/12/02/warren-buffett-children-philanthropic-trust/',
    featuredImage: '/assets/official/wp-thumb-1.webp',
    imageAlt: 'Warren Buffett with his three children Susie, Howard, and Peter Buffett',
    category: 'Business',
    categorySlug: 'business',
    publishedAt: '2026-12-02T14:04:51',
    formattedDate: '2 Dec 2026',
    readingTimeMinutes: 4,
    authorName: 'News Desk',
    isFeatured: true,
  },
  {
    id: 127764,
    title: 'Ashok Leyland Rolls Out 28-Seater Armoured Vehicle',
    excerpt:
      'Ashok Leyland has flagged off India’s first 28-seater bullet- and blast-protected Armoured Tactical Vehicle (ATT), developed to transport security personnel through high-risk areas.',
    url: 'https://en.channeliam.com/2026/12/02/ashok-leyland-armoured-tactical-vehicle/',
    featuredImage: '/assets/official/wp-thumb-2.webp',
    imageAlt: 'Ashok Leyland 28-seater Armoured Tactical Vehicle',
    category: 'Tech & Innovation',
    categorySlug: 'tech-innovation',
    publishedAt: '2026-12-02T12:37:31',
    formattedDate: '2 Dec 2026',
    readingTimeMinutes: 3,
    authorName: 'News Desk',
    isFeatured: true,
  },
  {
    id: 127756,
    title: 'Adani Plans Aircraft Manufacturing Facility in Gujarat',
    excerpt:
      'The Adani Group is planning to enter commercial aircraft manufacturing through a proposed partnership with Brazilian aerospace major Embraer to manufacture 140-seater passenger aircraft at Dholera.',
    url: 'https://en.channeliam.com/2026/12/02/adani-embraer-aircraft-manufacturing-partnership/',
    featuredImage: '/assets/official/wp-thumb-4.webp',
    imageAlt: 'Adani Embraer commercial aircraft manufacturing partnership visual',
    category: 'Economy',
    categorySlug: 'economy',
    publishedAt: '2026-12-02T11:13:52',
    formattedDate: '2 Dec 2026',
    readingTimeMinutes: 4,
    authorName: 'News Desk',
    isFeatured: true,
  },
  {
    id: 127752,
    title: 'Byju’s Parent Raises Aakash Stake to 32% After Settlement',
    excerpt:
      'A prolonged ownership dispute over Aakash Educational Services Limited has come to an end as Manipal Education and Medical Group increases its stake to 32 percent following settlement.',
    url: 'https://en.channeliam.com/2026/12/02/byjus-aakash-ownership-settlement/',
    featuredImage: '/assets/official/wp-thumb-5.webp',
    imageAlt: 'Byju’s parent MEMG and Aakash Educational Services ownership update',
    category: 'Startups',
    categorySlug: 'startups',
    publishedAt: '2026-12-02T10:52:11',
    formattedDate: '2 Dec 2026',
    readingTimeMinutes: 3,
    authorName: 'News Desk',
  },
  {
    id: 127760,
    title: 'UAE Eyes $800 Million BrahMos Missile Deal',
    excerpt:
      'India is moving closer to securing a major defence export agreement with the United Arab Emirates, as Abu Dhabi enters advanced negotiations to purchase BrahMos supersonic cruise missile systems.',
    url: 'https://en.channeliam.com/2026/12/02/uae-brahmos-missile-deal/',
    featuredImage: '/assets/official/wp-thumb-3.webp',
    imageAlt: 'India UAE BrahMos defence export report visual',
    category: 'Economy',
    categorySlug: 'economy',
    publishedAt: '2026-12-02T12:02:07',
    formattedDate: '2 Dec 2026',
    readingTimeMinutes: 3,
    authorName: 'News Desk',
  },
  {
    id: 127738,
    title: 'India and Africa Look to Boost Trade',
    excerpt:
      'India and African countries can work together across agriculture, food security, fertiliser supply, oil refining, and energy infrastructure for mutual economic benefit.',
    url: 'https://en.channeliam.com/2026/12/02/india-africa-economic-cooperation/',
    featuredImage: '/assets/official/wp-thumb-6.webp',
    imageAlt: 'India Africa partnership trade and economic growth',
    category: 'Leadership',
    categorySlug: 'leadership',
    publishedAt: '2026-12-02T10:00:00',
    formattedDate: '2 Dec 2026',
    readingTimeMinutes: 4,
    authorName: 'News Desk',
  },
];
