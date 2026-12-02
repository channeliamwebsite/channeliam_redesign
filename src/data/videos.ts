import type { VideoStory } from '../types/news';

export const VIDEO_STORIES: VideoStory[] = [
  {
    id: 'video-1',
    title: 'How Channeliam spotlights emerging founders and grassroots innovation across India',
    category: 'Founder Journeys',
    duration: '10:24',
    publishedDate: 'Nov 2026',
    thumbnail: '/assets/official/nisha-cover-1.png',
    thumbnailAlt: 'Nisha Krishnan reporting on camera with the Channeliam microphone',
    summary:
      'Editorial conversations with founders, industry operators, and regional builders shaping India’s startup and MSME landscape.',
    speaker: 'Nisha Krishnan · Channeliam',
    videoUrl: 'https://www.youtube.com/channel/UCS6gyG00zj3gfWkt9Z3GgxA',
  },
  {
    id: 'video-2',
    title: 'I Am An Entrepreneur Kochi: Import-export opportunities and startup scaleup insights',
    category: 'I Am Entrepreneur',
    duration: '04:37',
    publishedDate: 'Oct 2026',
    thumbnail: '/assets/official/entrepreneur-kochi.jpg',
    thumbnailAlt: 'I Am An Entrepreneur session with business leaders in Kochi',
    summary:
      'Highlights from Channeliam’s flagship entrepreneur meetup in Kochi exploring global trade pathways and practical business growth.',
    speaker: 'Channeliam Editorial',
    videoUrl: 'https://en.channeliam.com/2021/07/16/i-am-an-entrepreneur-kochi-edition-met-with-discussion-on-import-export-business-ideas/',
  },
  {
    id: 'video-3',
    title: 'Inside India’s AI startup cohort driving next-generation digital infrastructure',
    category: 'Tech & Innovation',
    duration: '06:18',
    publishedDate: 'Aug 2026',
    thumbnail: '/assets/official/startup-accelerator.webp',
    thumbnailAlt: 'Indian startup founders at an AI startup accelerator cohort',
    summary:
      'Meet the emerging product teams and engineering founders scaling AI-first applications for global markets.',
    speaker: 'Channeliam Startup Desk',
    videoUrl: 'https://en.channeliam.com/2026/08/09/google-play-accelerator-india-ai-startups/',
  },
];
