import type { FlagshipInitiative } from '../types/news';

/**
 * Configurable destination URLs for flagship initiatives.
 */
export const INITIATIVE_URLS = {
  shePower: 'https://shepower.in',
  iAmEntrepreneur: 'https://en.channeliam.com/category/i-am-an-entrepreneur/',
  iAmStartupStudio: '#upcoming-events', // Configurable until official external destination is published
  iAmYourMedia: 'https://iamyourmedia.com',
};

export interface ExtendedInitiative extends FlagshipInitiative {
  logo?: string;
  logoAlt?: string;
  imageClassName?: string;
  theme: 'blush' | 'light' | 'navy' | 'charcoal';
  highlights?: string[];
  isExternal: boolean;
}

export const FLAGSHIP_INITIATIVES: ExtendedInitiative[] = [
  {
    id: 'she-power',
    brand: 'SHE POWER',
    kicker: 'Inspire, Empower & Connect',
    description:
      'She Power equips women with practical skills, tools and confidence to grow professionally, build businesses and create meaningful impact.',
    ctaLabel: 'Explore She Power',
    url: INITIATIVE_URLS.shePower,
    isExternal: true,
    image: '/assets/official/nisha-cover-2.png',
    imageAlt: 'She Power leadership inauguration and women entrepreneurs forum',
    imageClassName: 'object-top',
    logo: '/assets/official/shepower-logo.webp',
    logoAlt: 'She Power official logo',
    accentLabel: '01',
    theme: 'blush',
    highlights: [
      'Women in Business',
      'Money Management',
      'AI & Cyber Safety',
      'Wellbeing',
      'Entrepreneurship',
    ],
  },
  {
    id: 'i-am-entrepreneur',
    brand: 'I AM ENTREPRENEUR',
    kicker: 'Founder Stories & Growth',
    description:
      'Stories, ideas and opportunities for India’s entrepreneurs.',
    ctaLabel: 'Explore',
    url: INITIATIVE_URLS.iAmEntrepreneur,
    isUrlConfigurable: true,
    isExternal: true,
    image: '/assets/official/startup-accelerator.webp',
    imageAlt: 'Indian entrepreneurs and startup founders cohort session',
    imageClassName: 'object-center',
    accentLabel: '02',
    theme: 'light',
  },
  {
    id: 'i-am-startup-studio',
    brand: 'I AM STARTUP STUDIO',
    kicker: 'Startup Ecosystem',
    description:
      'A growth platform for emerging startups and entrepreneurs.',
    ctaLabel: 'Explore',
    url: INITIATIVE_URLS.iAmStartupStudio,
    isUrlConfigurable: true,
    isExternal: false,
    image: '/assets/official/nisha-cover-3.png',
    imageAlt: 'Channeliam I Am Startup Studio founder feature on the ground',
    imageClassName: 'object-[18%_15%]',
    accentLabel: '03',
    theme: 'navy',
  },
  {
    id: 'i-am-your-media',
    brand: 'I AM YOUR MEDIA',
    kicker: 'Strategic Media That Creates Business Growth',
    description:
      'Strategic digital marketing, creative storytelling, brand communication, and performance-driven campaigns.',
    ctaLabel: 'Explore',
    url: INITIATIVE_URLS.iAmYourMedia,
    isExternal: true,
    image: '/assets/official/iamyourmedia-hero.webp',
    imageAlt: 'I Am Your Media creative strategy and brand communication team',
    logo: '/assets/official/iamyourmedia-logo.webp',
    logoAlt: 'I Am Your Media official logo',
    accentLabel: '04',
    theme: 'charcoal',
    highlights: [
      'Digital Marketing',
      'Creative Storytelling',
      'Brand Communication',
      'Performance-driven Campaigns',
    ],
  },
];
