import type { LanguageOption, NavigationItem, NewsCategorySlug } from '../types/news';

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  {
    code: 'en',
    label: 'English',
    nativeLabel: 'English',
    editionUrl: 'https://en.channeliam.com/',
  },
  {
    code: 'ml',
    label: 'Malayalam',
    nativeLabel: 'മലയാളം',
    editionUrl: 'https://channeliam.com/',
  },
  {
    code: 'ta',
    label: 'Tamil',
    nativeLabel: 'தமிழ்',
    editionUrl: 'https://tamil.channeliam.com/',
  },
  {
    code: 'hi',
    label: 'Hindi',
    nativeLabel: 'हिन्दी',
    editionUrl: 'https://hindi.channeliam.com/',
  },
];

export function getLanguageEditionUrl(code: LanguageOption['code']): string {
  return (
    LANGUAGE_OPTIONS.find((lang) => lang.code === code)?.editionUrl ??
    'https://en.channeliam.com/'
  );
}

export const NAVIGATION_ITEMS: NavigationItem[] = [
  {
    id: 'home',
    label: 'Home',
    href: '#top',
    categoryFilter: 'all',
  },
  {
    id: 'about-us',
    label: 'About Us',
    href: '#meet-our-founder',
  },
  {
    id: 'our-initiatives',
    label: 'Our Initiatives',
    href: '#flagship-initiatives',
    dropdown: [
      {
        label: 'She Power',
        href: '#flagship-initiatives',
        description: 'Equipping women in business, leadership, and impact',
      },
      {
        label: 'I Am Entrepreneur',
        href: '#flagship-initiatives',
        description: 'Stories, ideas, and opportunities for founders',
      },
      {
        label: 'I Am Startup Studio',
        href: '#flagship-initiatives',
        description: 'Growth platform for emerging startups',
      },
      {
        label: 'I Am Your Media',
        href: '#flagship-initiatives',
        description: 'Strategic media and creative campaigns for scale',
      },
    ],
  },
  {
    id: 'business-advisory',
    label: 'Business Advisory',
    href: '#business-advisory',
  },
  {
    id: 'beyond-channeliam',
    label: 'Beyond Channeliam',
    href: '#beyond-channeliam',
    dropdown: [
      {
        label: 'Content & Video Production',
        href: '#beyond-channeliam',
        description: 'Editorial films, executive interviews, and studios',
      },
      {
        label: 'Brand Visibility',
        href: '#beyond-channeliam',
        description: 'High-trust editorial storytelling for enterprises',
      },
      {
        label: 'Performance Marketing',
        href: '#beyond-channeliam',
        description: 'Measurable demand and audience acquisition',
      },
      {
        label: 'Digital Solutions',
        href: '#beyond-channeliam',
        description: 'Web platforms, media systems, and digital scale',
      },
    ],
  },
  {
    id: 'videos',
    label: 'Videos',
    href: '#video-stories',
  },
  {
    id: 'events',
    label: 'Events',
    href: '#upcoming-events',
  },
  {
    id: 'contact',
    label: 'Contact',
    href: '#contact',
  },
];

export const DRAWER_NEWS_CATEGORIES: Array<{
  label: string;
  slug: NewsCategorySlug;
}> = [
  { label: 'All Headlines', slug: 'all' },
  { label: 'Latest News', slug: 'news' },
  { label: 'Business', slug: 'business' },
  { label: 'Economy', slug: 'economy' },
  { label: 'Startups', slug: 'startups' },
  { label: 'Tech & Innovation', slug: 'tech-innovation' },
  { label: 'Leadership', slug: 'leadership' },
];
