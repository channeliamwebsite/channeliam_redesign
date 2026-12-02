import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateReadingTimeMinutes,
  filterArticles,
  formatEditorialDate,
  isCacheFresh,
  mapCategoryToSlug,
  stripHtmlAndDecode,
  transformWordPressPost,
} from './newsTransform';
import { validateNewsletterEmail, normalizeSearchQuery } from './validation';
import { clearNewsCache, fetchChanneliamNews } from '../services/newsService';
import type { WordPressPostRaw } from '../types/news';

test('stripHtmlAndDecode removes HTML tags and decodes entities', () => {
  const input = '<p>India&#8217;s EV Market &amp; Startups &mdash; Growth</p>';
  assert.equal(stripHtmlAndDecode(input), 'India’s EV Market & Startups — Growth');
});

test('calculateReadingTimeMinutes computes at least 1 min and rounds up', () => {
  assert.equal(calculateReadingTimeMinutes('Short headline'), 1);
  const words450 = Array.from({ length: 450 }, (_, i) => `word${i}`).join(' ');
  assert.equal(calculateReadingTimeMinutes(words450), 3);
});

test('formatEditorialDate formats ISO date into editorial string', () => {
  assert.equal(formatEditorialDate('2026-12-01T09:30:00Z'), '1 Dec 2026');
  assert.equal(formatEditorialDate('2027-02-15T00:00:00Z'), '15 Feb 2027');
});

test('mapCategoryToSlug maps editorial categories and context accurately', () => {
  assert.equal(mapCategoryToSlug('Startups & Founders'), 'startups');
  assert.equal(mapCategoryToSlug('Tech & Innovation'), 'tech-innovation');
  assert.equal(mapCategoryToSlug('Macro Economy'), 'economy');
  assert.equal(mapCategoryToSlug('Leadership'), 'leadership');
  assert.equal(mapCategoryToSlug('Corporate Business'), 'business');
  assert.equal(
    mapCategoryToSlug('News Update', 'news-update', 'India trade export billion aircraft deal'),
    'economy'
  );
  assert.equal(
    mapCategoryToSlug('News Update', 'news-update', 'AI startup funding round'),
    'startups'
  );
});

test('transformWordPressPost converts WordPress REST response into NewsArticle', () => {
  const raw: WordPressPostRaw = {
    id: 42,
    date: '2026-12-01T10:00:00Z',
    link: 'https://en.channeliam.com/sample-story/',
    title: { rendered: 'Kerala&#8217;s Maritime Corridor Gains Momentum' },
    excerpt: { rendered: '<p>New private port investments reshape coastal logistics.</p>' },
    _embedded: {
      'wp:featuredmedia': [
        { source_url: 'https://en.channeliam.com/img.jpg', alt_text: 'Port view' },
      ],
      'wp:term': [[{ id: 3, name: 'Business', slug: 'business' }]],
      author: [{ name: 'Nisha Krishnan' }],
    },
  };

  const article = transformWordPressPost(raw, '/fallback.jpg');
  assert.equal(article.id, 42);
  assert.equal(article.title, 'Kerala’s Maritime Corridor Gains Momentum');
  assert.equal(article.excerpt, 'New private port investments reshape coastal logistics.');
  assert.equal(article.featuredImage, 'https://en.channeliam.com/img.jpg');
  assert.equal(article.category, 'Business');
  assert.equal(article.categorySlug, 'business');
  assert.equal(article.authorName, 'Nisha Krishnan');
  assert.equal(article.formattedDate, '1 Dec 2026');
  assert.equal(article.url, 'https://en.channeliam.com/sample-story/');
});

test('filterArticles filters by category and search query', () => {
  const sample = [
    transformWordPressPost(
      {
        id: 1,
        date: '2026-12-01T10:00:00Z',
        link: 'https://en.channeliam.com/1',
        title: { rendered: 'Startup Funding in Kochi' },
        excerpt: { rendered: '<p>Seed rounds rise.</p>' },
        _embedded: { 'wp:term': [[{ id: 1, name: 'Startups', slug: 'startups' }]] },
      },
      '/f.jpg'
    ),
    transformWordPressPost(
      {
        id: 2,
        date: '2026-12-01T10:00:00Z',
        link: 'https://en.channeliam.com/2',
        title: { rendered: 'Industrial Policy Update' },
        excerpt: { rendered: '<p>Manufacturing incentives.</p>' },
        _embedded: { 'wp:term': [[{ id: 2, name: 'Economy', slug: 'economy' }]] },
      },
      '/f.jpg'
    ),
  ];

  assert.equal(filterArticles(sample, 'all', '').length, 2);
  assert.equal(filterArticles(sample, 'startups', '').length, 1);
  assert.equal(filterArticles(sample, 'all', 'kochi').length, 1);
  assert.equal(filterArticles(sample, 'economy', 'kochi').length, 0);
});

test('isCacheFresh respects TTL bounds', () => {
  assert.equal(isCacheFresh(1000, 2000, 5000), true);
  assert.equal(isCacheFresh(1000, 6000, 5000), false);
});

test('validateNewsletterEmail rejects empty/invalid emails and accepts valid ones', () => {
  assert.equal(validateNewsletterEmail('').valid, false);
  assert.equal(validateNewsletterEmail('not-an-email').valid, false);
  assert.equal(validateNewsletterEmail('reader@channeliam.com').valid, true);
  assert.equal(normalizeSearchQuery('  ev   startups '), 'ev startups');
});

test('fetchChanneliamNews transforms live WordPress JSON and falls back cleanly on failure', async () => {
  clearNewsCache();
  const mockPosts: WordPressPostRaw[] = [
    {
      id: 900,
      date: '2026-12-02T00:00:00Z',
      link: 'https://en.channeliam.com/wp-live-test/',
      title: { rendered: 'Live API Test Story' },
      excerpt: { rendered: '<p>Verified WordPress payload.</p>' },
      _embedded: { 'wp:term': [[{ id: 1, name: 'Business', slug: 'business' }]] },
    },
  ];

  const liveResult = await fetchChanneliamNews({
    connectLiveApi: true,
    forceRefresh: true,
    fetcher: (async () =>
      ({
        ok: true,
        status: 200,
        json: async () => mockPosts,
      }) as Response) as typeof fetch,
  });

  assert.equal(liveResult.source, 'wordpress-api');
  assert.equal(liveResult.articles[0].title, 'Live API Test Story');

  clearNewsCache();
  const fallbackResult = await fetchChanneliamNews({
    connectLiveApi: true,
    forceRefresh: true,
    fetcher: (async () => {
      throw new Error('Network unreachable');
    }) as unknown as typeof fetch,
  });

  assert.equal(fallbackResult.source, 'editorial-fallback');
  assert.ok(fallbackResult.articles.length >= 4);
  assert.equal(fallbackResult.errorMessage, 'Network unreachable');
});

test('navigation and direct language switcher expose verified URLs and landing-page sections', async () => {
  const { LANGUAGE_OPTIONS, NAVIGATION_ITEMS, getLanguageEditionUrl } = await import(
    '../data/navigation'
  );
  assert.equal(getLanguageEditionUrl('en'), 'https://en.channeliam.com/');
  assert.equal(getLanguageEditionUrl('ml'), 'https://channeliam.com/');
  assert.equal(getLanguageEditionUrl('ta'), 'https://tamil.channeliam.com/');
  assert.equal(getLanguageEditionUrl('hi'), 'https://hindi.channeliam.com/');
  assert.equal(LANGUAGE_OPTIONS.length, 4);

  const labels = NAVIGATION_ITEMS.map((item) => item.label);
  assert.deepEqual(labels, [
    'Home',
    'About Us',
    'Our Initiatives',
    'Business Advisory',
    'Beyond Channeliam',
    'Videos',
    'Events',
    'Contact',
  ]);
});

