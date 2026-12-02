import { ArrowRight, Check } from 'lucide-react';
import { EditorialImage } from '../common/EditorialImage';

const ADVISORY_CAPABILITIES = [
  'Strategic Growth & Valuation',
  'Sales Acceleration & Business Expansion',
  'Acting CXO Advisory',
  'Digital & AI Transformation',
  'Franchise & Distribution',
  'Family Office & Succession',
  'Enterprise AI & Automation',
];

export function BusinessAdvisory() {
  return (
    <section
      id="business-advisory"
      aria-labelledby="business-advisory-heading"
      className="scroll-mt-14 bg-[#FAF9F7] py-10 sm:py-12 border-b border-neutral-200"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left Column: Strategic Business Advisory Copy, 7 Capabilities & CTA */}
            <div className="lg:col-span-7 p-6 sm:p-9 lg:p-11 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-3">
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#D71920]">
                    Strategic Business Advisory by Channeliam
                  </span>
                  <span className="h-[2px] w-8 bg-[#D71920]" aria-hidden="true" />
                </div>

                <h2
                  id="business-advisory-heading"
                  className="mt-3 font-editorial text-3xl sm:text-4xl font-bold leading-[1.12] tracking-tight text-[#111111]"
                >
                  Stop Running Your Business Alone.{' '}
                  <span className="text-[#D71920]">
                    Start Scaling Your Empire.
                  </span>
                </h2>

                <p className="mt-3.5 max-w-2xl text-sm sm:text-[15px] leading-relaxed text-neutral-600">
                  Partner with seasoned industry leaders and functional CXO
                  advisors to unlock strategic growth, enterprise governance,
                  market expansion, and AI-ready transformation.
                </p>

                {/* 7 Core Advisory Capabilities */}
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2.5">
                  {ADVISORY_CAPABILITIES.map((capability) => (
                    <div
                      key={capability}
                      className="flex items-center gap-2.5 rounded-xl border border-neutral-200/90 bg-[#FAF9F7] px-3.5 py-2.5"
                    >
                      <span
                        className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#D71920] text-white"
                        aria-hidden="true"
                      >
                        <Check className="h-3 w-3" strokeWidth={2.6} />
                      </span>
                      <span className="text-xs sm:text-[13px] font-semibold text-[#111111] leading-snug">
                        {capability}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-7 pt-5 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-4">
                <a
                  href="https://channeliam.com/business_advisory/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#D71920] px-6 py-3 text-xs sm:text-sm font-semibold text-white hover:bg-[#B51218] transition-colors whitespace-nowrap"
                >
                  <span>Apply for Business Advisory</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <span className="text-xs font-medium text-neutral-500">
                  Confidential executive consultation
                </span>
              </div>
            </div>

            {/* Right Column: Official Advisory Boardroom Image */}
            <div className="lg:col-span-5 relative min-h-[300px] lg:min-h-full bg-[#111111]">
              <EditorialImage
                src="/assets/official/advisory-hero.webp"
                alt="Channeliam Strategic Business Advisory executive boardroom session"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 text-white">
                <span className="inline-block rounded bg-[#D71920] px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-wider mb-2">
                  Channeliam Advisory Practice
                </span>
                <p className="font-editorial text-lg sm:text-xl font-semibold leading-snug">
                  Dedicated boardroom mentorship and operational scale for
                  founders and family enterprises.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
