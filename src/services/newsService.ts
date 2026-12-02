import { FALLBACK_NEWS_ARTICLES } from '../data/fallbackNews';
import type {
  NewsArticle,
  NewsServiceResult,
  WordPressPostRaw,
} from '../types/news';
import { isCacheFresh, transformWordPressPost } from '../utils/newsTransform';

export const WORDPRESS_REST_ENDPOINT =
  'https://en.channeliam.com/wp-json/wp/v2/posts?per_page=10&_embed';

const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes
const STORAGE_CACHE_KEY = 'channeliam_wp_news_cache_v3';

interface CachedPayload {
  articles: NewsArticle[];
  fetchedAt: number;
}

let memoryCache: CachedPayload | null = null;

function readStoredCache(now: number): CachedPayload | null {
  if (memoryCache && isCacheFresh(memoryCache.fetchedAt, now, CACHE_TTL_MS)) {
    return memoryCache;
  }
  try {
    if (typeof window === 'undefined' || !window.sessionStorage) return null;
    const raw = window.sessionStorage.getItem(STORAGE_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedPayload;
    if (
      Array.isArray(parsed.articles) &&
      parsed.articles.length > 0 &&
      isCacheFresh(parsed.fetchedAt, now, CACHE_TTL_MS)
    ) {
      memoryCache = parsed;
      return parsed;
    }
  } catch {
    return null;
  }
  return null;
}

function writeStoredCache(payload: CachedPayload): void {
  memoryCache = payload;
  try {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      window.sessionStorage.setItem(STORAGE_CACHE_KEY, JSON.stringify(payload));
    }
  } catch {
    // Ignore storage quota errors silently
  }
}

export function clearNewsCache(): void {
  memoryCache = null;
  try {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      window.sessionStorage.removeItem(STORAGE_CACHE_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

export interface FetchNewsOptions {
  connectLiveApi?: boolean;
  forceRefresh?: boolean;
  timeoutMs?: number;
  fetcher?: typeof fetch;
}

export async function fetchChanneliamNews(
  options: FetchNewsOptions = {}
): Promise<NewsServiceResult> {
  const now = Date.now();
  const envDisableLive =
    typeof import.meta !== 'undefined' &&
    (import.meta as unknown as { env?: Record<string, string> }).env
      ?.VITE_DISABLE_WP_API === 'true';

  const shouldCallLiveApi = options.connectLiveApi ?? !envDisableLive;

  if (!options.forceRefresh) {
    const cached = readStoredCache(now);
    if (cached) {
      return {
        articles: cached.articles,
        source: 'cached',
        fetchedAt: cached.fetchedAt,
      };
    }
  }

  if (!shouldCallLiveApi) {
    const payload: CachedPayload = {
      articles: FALLBACK_NEWS_ARTICLES,
      fetchedAt: now,
    };
    writeStoredCache(payload);
    return {
      articles: FALLBACK_NEWS_ARTICLES,
      source: 'editorial-fallback',
      fetchedAt: now,
    };
  }

  const controller = new AbortController();
  const timeout = setTimeout(
    () => controller.abort(),
    options.timeoutMs ?? 4500
  );

  try {
    const activeFetch = options.fetcher ?? fetch;
    const response = await activeFetch(WORDPRESS_REST_ENDPOINT, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`WordPress API responded with status ${response.status}`);
    }

    const rawPosts = (await response.json()) as WordPressPostRaw[];
    if (!Array.isArray(rawPosts) || rawPosts.length === 0) {
      throw new Error('WordPress API returned no articles.');
    }

    const fallbackPool = FALLBACK_NEWS_ARTICLES.map((item) => item.featuredImage);
    const articles = rawPosts.map((post, idx) =>
      transformWordPressPost(post, fallbackPool[idx % fallbackPool.length])
    );

    writeStoredCache({ articles, fetchedAt: now });

    return {
      articles,
      source: 'wordpress-api',
      fetchedAt: now,
    };
  } catch (err) {
    const message =
      err instanceof Error
        ? err.message
        : 'Unable to reach Channeliam news feed.';
    return {
      articles: FALLBACK_NEWS_ARTICLES,
      source: 'editorial-fallback',
      fetchedAt: now,
      errorMessage: message,
    };
  } finally {
    clearTimeout(timeout);
  }
}
