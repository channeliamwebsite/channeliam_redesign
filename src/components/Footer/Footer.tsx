import {
  Linkedin,
  Youtube,
  Instagram,
  Twitter,
  Mail,
  MapPin,
  ArrowUpRight,
} from 'lucide-react';
import { ChanneliamLogo } from '../common/ChanneliamLogo';
import { FLAGSHIP_INITIATIVES } from '../../data/initiatives';
import type { NewsCategorySlug } from '../../types/news';

interface FooterProps {
  onSelectCategory: (category: NewsCategorySlug) => void;
}

const QUICK_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'Beyond Channeliam', href: '#beyond-channeliam' },
  { label: 'Flagship Initiatives', href: '#flagship-initiatives' },
  { label: 'Meet Our Founder', href: '#meet-our-founder' },
  { label: 'Business Advisory', href: '#business-advisory' },
  { label: 'Video Stories', href: '#video-stories' },
  { label: 'Upcoming Events', href: '#upcoming-events' },
];

const BUSINESS_CATEGORIES: Array<{ label: string; slug: NewsCategorySlug }> = [
  { label: 'Latest News', slug: 'news' },
  { label: 'Business', slug: 'business' },
  { label: 'Economy', slug: 'economy' },
  { label: 'Startups', slug: 'startups' },
  { label: 'Tech & Innovation', slug: 'tech-innovation' },
  { label: 'Leadership', slug: 'leadership' },
];

const SOCIAL_LINKS = [
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/channeliam/',
    icon: Linkedin,
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/channel/UCS6gyG00zj3gfWkt9Z3GgxA',
    icon: Youtube,
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/channeliam/',
    icon: Instagram,
  },
  {
    name: 'X (Twitter)',
    href: 'https://x.com/channeliam',
    icon: Twitter,
  },
];

export function Footer({ onSelectCategory }: FooterProps) {
  return (
    <footer id="contact" className="scroll-mt-14 bg-[#111111] text-white">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Brand Summary */}
          <div className="lg:col-span-3">
            <a href="#top" aria-label="Channeliam Top" className="inline-block">
              <ChanneliamLogo variant="light" />
            </a>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#FF8A8E]">
              More Than News · Business | Ideas | People | Impact
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-neutral-300">
              Channeliam is a multilingual business media platform covering
              entrepreneurship, economy, startups, technology, leadership and
              changemakers across India.
            </p>

            {/* Social Media Icons */}
            <div className="mt-6 flex items-center gap-2.5">
              {SOCIAL_LINKS.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Channeliam on ${social.name}`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-neutral-200 hover:border-[#D71920] hover:bg-[#D71920] hover:text-white transition-colors"
                  >
                    <Icon className="h-4 w-4" strokeWidth={1.75} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white mb-4">
              Quick Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-neutral-300">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="hover:text-white hover:underline decoration-[#D71920] underline-offset-4 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Business Categories */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white mb-4">
              Categories
            </h3>
            <ul className="space-y-2.5 text-sm text-neutral-300">
              {BUSINESS_CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <a
                    href="#hero-news"
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectCategory(cat.slug);
                      document
                        .getElementById('hero-news')
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="hover:text-white hover:underline decoration-[#D71920] underline-offset-4 transition-colors"
                  >
                    {cat.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Flagship Initiatives */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white mb-4">
              Initiatives
            </h3>
            <ul className="space-y-2.5 text-sm text-neutral-300">
              {FLAGSHIP_INITIATIVES.map((init) => (
                <li key={init.id}>
                  <a
                    href={init.url}
                    target={init.isExternal ? '_blank' : undefined}
                    rel={init.isExternal ? 'noopener noreferrer' : undefined}
                    className="inline-flex items-center gap-1 hover:text-white hover:underline decoration-[#D71920] underline-offset-4 transition-colors"
                  >
                    <span>{init.brand}</span>
                    {init.isExternal && (
                      <ArrowUpRight className="h-3 w-3 text-[#D71920]" />
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Business Advisory */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white mb-4">
              Contact &amp; Advisory
            </h3>
            <ul className="space-y-3 text-sm text-neutral-300">
              <li className="flex items-start gap-2.5">
                <Mail
                  className="h-4 w-4 text-[#D71920] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <a
                  href="mailto:editorial@channeliam.com"
                  className="hover:text-white transition-colors whitespace-nowrap"
                >
                  editorial@channeliam.com
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="h-4 w-4 text-[#D71920] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>Kochi &amp; Bengaluru, India</span>
              </li>
              <li className="pt-2">
                <a
                  href="https://channeliam.com/business_advisory/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-[#D71920] px-4 py-2 rounded-full hover:bg-[#B51218] transition-colors"
                >
                  <span>Business Advisory</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-neutral-400">
          <p>© {new Date().getFullYear()} Channeliam. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href="https://en.channeliam.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              English Edition
            </a>
            <a
              href="https://channeliam.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Channeliam.com
            </a>
            <a
              href="https://channeliam.com/business_advisory/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Advisory
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
