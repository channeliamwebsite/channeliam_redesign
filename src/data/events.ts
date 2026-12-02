import type { UpcomingEvent } from '../types/news';

/**
 * Configurable event registration destinations.
 */
export const EVENT_DESTINATIONS = {
  shePowerSummit2027: 'https://shepower.in',
  startupStudioForum2027: 'https://en.channeliam.com/',
  businessAdvisoryForum2027: 'https://channeliam.com/business_advisory/',
};

export const UPCOMING_EVENTS: UpcomingEvent[] = [
  {
    id: 'she-power-summit-2027',
    title: 'She Power Summit 2027',
    subtitle: 'Inspire, Empower & Connect',
    date: '15 Feb 2027',
    location: 'Kochi',
    venue: 'Kochi, Kerala',
    category: 'Flagship Summit',
    description:
      'Equipping women leaders and entrepreneurs across business, money management, AI & cyber safety, and wellbeing.',
    ctaLabel: 'Register Now',
    registrationUrl: EVENT_DESTINATIONS.shePowerSummit2027,
    isUrlConfigurable: true,
    bannerImage: '/assets/official/nisha-cover-2.png',
    bannerAlt: 'She Power Summit leadership inauguration and women entrepreneurs forum',
  },
  {
    id: 'i-am-entrepreneur-conclave-2027',
    title: 'I Am Entrepreneur Circuit 2027',
    subtitle: 'Stories, Ideas & Opportunities for Founders',
    date: '24 Apr 2027',
    location: 'Bengaluru',
    venue: 'Bengaluru, Karnataka',
    category: 'Startup & MSME Forum',
    description:
      'Bringing together entrepreneurs, investors, and ecosystem mentors for actionable growth workshops and founder dialogues.',
    ctaLabel: 'Register Now',
    registrationUrl: EVENT_DESTINATIONS.startupStudioForum2027,
    isUrlConfigurable: true,
    bannerImage: '/assets/official/startup-accelerator.webp',
    bannerAlt: 'Indian startup founders and entrepreneurs conclave cohort',
  },
  {
    id: 'strategic-advisory-roundtable-2027',
    title: 'Strategic Growth & Valuation Roundtable',
    subtitle: 'Channeliam Business Advisory Forum',
    date: '18 Jun 2027',
    location: 'Kochi',
    venue: 'Kochi, Kerala',
    category: 'Executive Advisory',
    description:
      'Closed-door boardroom clinic with Acting CXOs covering valuation, sales acceleration, and enterprise AI transformation.',
    ctaLabel: 'Register Now',
    registrationUrl: EVENT_DESTINATIONS.businessAdvisoryForum2027,
    isUrlConfigurable: true,
    bannerImage: '/assets/official/advisory-hero.webp',
    bannerAlt: 'Channeliam Strategic Business Advisory executive roundtable',
  },
];
