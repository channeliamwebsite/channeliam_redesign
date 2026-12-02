import { useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Check } from 'lucide-react';
import {
  FLAGSHIP_INITIATIVES,
  type ExtendedInitiative,
} from '../../data/initiatives';
import { EditorialImage } from '../common/EditorialImage';

function InitiativeCard({ item }: { item: ExtendedInitiative }) {
  const isDark = item.theme === 'navy' || item.theme === 'charcoal';

  const cardBgClass =
    item.theme === 'blush'
      ? 'bg-gradient-to-br from-[#FBF2F4] via-[#FAF9F7] to-[#F5E3E8] border-[#EFE0E4] text-[#111111]'
      : item.theme === 'navy'
      ? 'bg-gradient-to-br from-[#132238] via-[#1B3151] to-[#0F172A] border-[#1E3354] text-white'
      : item.theme === 'charcoal'
      ? 'bg-gradient-to-br from-[#171717] via-[#1F1F1F] to-[#111111] border-[#2C2C2C] text-white'
      : 'bg-[#F8F8FA] border-neutral-200 text-[#111111]';

  const ctaClass =
    item.theme === 'light'
      ? 'border border-[#D71920] bg-white text-[#D71920] hover:bg-[#D71920] hover:text-white'
      : 'bg-[#D71920] text-white hover:bg-[#B51218]';

  return (
    <article
      className={`group relative flex overflow-hidden rounded-2xl border min-h-[245px] sm:min-h-[255px] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${cardBgClass}`}
    >
      {/* Left Brand, Highlights, and CTA Column */}
      <div className="relative z-10 flex w-[62%] flex-col justify-between p-5 sm:p-6">
        <div>
          {item.logo ? (
            <div className="mb-2">
              <img
                src={item.logo}
                alt={item.logoAlt ?? item.brand}
                className="h-8 sm:h-9 w-auto object-contain object-left"
              />
            </div>
          ) : item.id === 'i-am-entrepreneur' ? (
            <h3 className="font-sans text-lg sm:text-[21px] font-extrabold leading-[1.05] tracking-tight text-[#111111]">
              I <span className="text-[#D71920]">AM</span>
              <span className="block">ENTREPRENEUR</span>
            </h3>
          ) : (
            <div className="flex items-center gap-2">
              <h3 className="font-sans text-lg sm:text-[20px] font-extrabold leading-[1.08] tracking-tight text-white">
                I AM
                <span className="block">STARTUP STUDIO</span>
              </h3>
            </div>
          )}

          {item.highlights && item.highlights.length > 0 ? (
            <>
              <p
                className={`mt-1.5 text-[11.5px] font-semibold ${
                  isDark ? 'text-white/90' : 'text-[#D71920]'
                }`}
              >
                {item.kicker}
              </p>
              <ul className="mt-2 grid grid-cols-1 gap-1">
                {item.highlights.slice(0, 4).map((hl) => (
                  <li
                    key={hl}
                    className={`flex items-center gap-1.5 text-[11px] leading-tight ${
                      isDark ? 'text-neutral-200' : 'text-neutral-700'
                    }`}
                  >
                    <Check
                      className="h-3 w-3 shrink-0 text-[#D71920]"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    <span className="truncate">{hl}</span>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p
              className={`mt-2.5 text-xs sm:text-[13px] leading-relaxed line-clamp-3 ${
                isDark ? 'text-neutral-200' : 'text-neutral-700'
              }`}
            >
              {item.description}
            </p>
          )}
        </div>

        <div className="mt-4">
          <a
            href={item.url}
            target={item.isExternal ? '_blank' : undefined}
            rel={item.isExternal ? 'noopener noreferrer' : undefined}
            aria-label={`${item.brand} — ${item.ctaLabel}`}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${ctaClass}`}
          >
            <span>{item.ctaLabel}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Right Portrait / Feature Photography Panel */}
      <div className="relative w-[42%] -ml-[4%] shrink-0 overflow-hidden">
        <EditorialImage
          src={item.image}
          alt={item.imageAlt}
          loading="lazy"
          className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
            item.imageClassName ?? 'object-top'
          }`}
        />
        <div
          aria-hidden="true"
          className={`absolute inset-y-0 left-0 w-10 bg-gradient-to-r ${
            item.theme === 'blush'
              ? 'from-[#F7E9ED] to-transparent'
              : item.theme === 'navy'
              ? 'from-[#172944] to-transparent'
              : item.theme === 'charcoal'
              ? 'from-[#1A1A1A] to-transparent'
              : 'from-[#F8F8FA] to-transparent'
          }`}
        />
      </div>
    </article>
  );
}

export function FlagshipInitiatives() {
  const [startIndex, setStartIndex] = useState(0);
  const [showAll, setShowAll] = useState(false);

  const maxStart = Math.max(0, FLAGSHIP_INITIATIVES.length - 3);
  const visibleItems = showAll
    ? FLAGSHIP_INITIATIVES
    : FLAGSHIP_INITIATIVES.slice(startIndex, startIndex + 3);

  const handlePrev = () => {
    setStartIndex((prev) => (prev <= 0 ? maxStart : prev - 1));
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev >= maxStart ? 0 : prev + 1));
  };

  return (
    <section
      id="flagship-initiatives"
      aria-labelledby="flagship-initiatives-heading"
      className="scroll-mt-14 bg-white py-6 sm:py-8"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {/* Header Row matching reference: Our Flagship Initiatives + Controls + View All Initiatives */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <h2
            id="flagship-initiatives-heading"
            className="font-editorial text-2xl sm:text-3xl font-bold text-[#111111]"
          >
            Our Flagship <span className="text-[#D71920]">Initiatives</span>
          </h2>

          <div className="flex items-center gap-3">
            {!showAll && maxStart > 0 && (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous flagship initiative"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-neutral-300 bg-white text-[#111111] hover:border-[#D71920] hover:text-[#D71920] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next flagship initiative"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-neutral-300 bg-white text-[#111111] hover:border-[#D71920] hover:text-[#D71920] transition-colors cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-1 text-xs sm:text-[13px] font-semibold text-[#D71920] hover:underline cursor-pointer whitespace-nowrap"
            >
              <span>
                {showAll ? 'Show 3-Card Row' : 'View All Initiatives'}
              </span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Preserve 3-card row composition by default; expandable to all 4 on demand */}
        <div
          className={`grid grid-cols-1 gap-5 ${
            showAll ? 'md:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-3'
          }`}
        >
          {visibleItems.map((item) => (
            <InitiativeCard key={item.id} item={item} />
          ))}
        </div>

        {/* Carousel step indicators when in 3-card row mode */}
        {!showAll && maxStart > 0 && (
          <div
            className="mt-4 flex items-center justify-center gap-2"
            role="tablist"
            aria-label="Flagship initiatives carousel pages"
          >
            {[0, 1].map((idx) => (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={startIndex === idx}
                aria-label={`Show initiatives group ${idx + 1}`}
                onClick={() => setStartIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                  startIndex === idx
                    ? 'w-7 bg-[#D71920]'
                    : 'w-5 bg-neutral-300 hover:bg-neutral-400'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
