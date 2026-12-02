import { useState, useEffect, useCallback } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Calendar,
  Clock,
  RefreshCw,
  AlertCircle,
  SearchX,
} from 'lucide-react';
import { EditorialImage } from '../common/EditorialImage';
import { TopStories } from '../TopStories/TopStories';
import type { NewsArticle, NewsCategorySlug } from '../../types/news';

interface HeroNewsProps {
  articles: NewsArticle[];
  isLoading: boolean;
  errorMessage?: string;
  activeCategory: NewsCategorySlug;
  searchQuery: string;
  onResetFilters: () => void;
  onRetryFetch: () => void;
}

const CATEGORY_LABELS: Record<NewsCategorySlug, string> = {
  all: 'All',
  news: 'Latest News',
  business: 'Business',
  economy: 'Economy',
  startups: 'Startups',
  'tech-innovation': 'Tech & Innovation',
  leadership: 'Leadership',
};

export function HeroNews({
  articles,
  isLoading,
  errorMessage,
  activeCategory,
  searchQuery,
  onResetFilters,
  onRetryFetch,
}: HeroNewsProps) {
  const sliderArticles = articles.slice(0, Math.min(articles.length, 3));
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    setActiveIndex(0);
  }, [activeCategory, searchQuery, articles.length]);

  const handleNext = useCallback(() => {
    if (sliderArticles.length <= 1) return;
    setActiveIndex((prev) => (prev + 1) % sliderArticles.length);
  }, [sliderArticles.length]);

  const handlePrev = useCallback(() => {
    if (sliderArticles.length <= 1) return;
    setActiveIndex((prev) =>
      prev === 0 ? sliderArticles.length - 1 : prev - 1
    );
  }, [sliderArticles.length]);

  useEffect(() => {
    if (isPaused || sliderArticles.length <= 1) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(handleNext, 6500);
    return () => window.clearInterval(timer);
  }, [isPaused, sliderArticles.length, handleNext]);

  const activeArticle = sliderArticles[activeIndex];

  const sidebarPool = articles.filter(
    (item) => !activeArticle || item.id !== activeArticle.id
  );
  const topStories = (sidebarPool.length >= 3 ? sidebarPool : articles).slice(
    0,
    3
  );

  const activeCategoryLabel = CATEGORY_LABELS[activeCategory] ?? 'All';

  return (
    <section
      id="hero-news"
      aria-label="Featured Business News"
      className="scroll-mt-14 bg-white pt-5 pb-6 sm:pt-6 sm:pb-8"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {(activeCategory !== 'all' || searchQuery || errorMessage) && (
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 pb-3">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              {activeCategory !== 'all' && (
                <span className="font-semibold text-[#111111]">
                  Section:{' '}
                  <span className="text-[#D71920]">{activeCategoryLabel}</span>
                </span>
              )}
              {searchQuery && (
                <span className="text-neutral-600">
                  Results for{' '}
                  <strong className="text-[#111111]">“{searchQuery}”</strong> (
                  <span className="tabular-nums">{articles.length}</span>)
                </span>
              )}
              {errorMessage && (
                <span className="inline-flex items-center gap-1.5 text-neutral-600">
                  <AlertCircle className="h-3.5 w-3.5 text-[#D71920]" />
                  <span>Showing offline editorial edition</span>
                </span>
              )}
            </div>
            {(activeCategory !== 'all' || searchQuery) && (
              <button
                type="button"
                onClick={onResetFilters}
                className="text-xs font-semibold text-[#D71920] hover:underline cursor-pointer"
              >
                Reset Filter
              </button>
            )}
          </div>
        )}

        {/* Two-column layout: ~68% left featured news slider, ~32% right Top Stories */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-start">
          {/* Left 68% (8 of 12 cols) */}
          <div className="lg:col-span-8">
            {isLoading ? (
              <div
                className="relative h-[400px] sm:h-[440px] lg:h-[470px] w-full rounded-2xl bg-[#F2F2F2] animate-pulse p-8 flex flex-col justify-end"
                aria-busy="true"
                aria-label="Loading featured news"
              >
                <div className="h-5 w-24 bg-neutral-300 rounded mb-4" />
                <div className="h-9 w-3/4 bg-neutral-300 rounded mb-3" />
                <div className="h-4 w-1/2 bg-neutral-300 rounded" />
              </div>
            ) : !activeArticle ? (
              <div className="flex flex-col items-center justify-center h-[400px] sm:h-[460px] border border-neutral-200 bg-[#FAF9F7] rounded-2xl px-6 text-center">
                <SearchX
                  className="h-10 w-10 text-[#D71920] mb-3"
                  strokeWidth={1.5}
                />
                <h1 className="font-editorial text-2xl font-bold text-[#111111]">
                  No matching stories found
                </h1>
                <p className="mt-2 max-w-md text-sm text-neutral-600">
                  Try clearing your search terms or switching back to all
                  Channeliam English news sections.
                </p>
                <div className="mt-5 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={onResetFilters}
                    className="px-5 py-2.5 text-xs font-semibold bg-[#D71920] text-white rounded-full hover:bg-[#B51218] transition-colors cursor-pointer"
                  >
                    Show All Headlines
                  </button>
                  <button
                    type="button"
                    onClick={onRetryFetch}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold border border-neutral-300 text-[#111111] rounded-full hover:border-[#111111] transition-colors cursor-pointer"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    <span>Refresh Feed</span>
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div
                  className="relative h-[400px] sm:h-[440px] lg:h-[470px] w-full overflow-hidden rounded-2xl bg-[#111111] group shadow-sm"
                  onMouseEnter={() => setIsPaused(true)}
                  onMouseLeave={() => setIsPaused(false)}
                  onFocus={() => setIsPaused(true)}
                  onBlur={() => setIsPaused(false)}
                  aria-roledescription="carousel"
                  aria-label="Featured headlines slider"
                >
                  <EditorialImage
                    src={activeArticle.featuredImage}
                    alt={activeArticle.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />

                  {/* Dark Editorial Gradient Scrim */}
                  <div
                    className="absolute inset-0 bg-gradient-to-r from-black/88 via-black/55 to-black/20"
                    aria-hidden="true"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20"
                    aria-hidden="true"
                  />

                  {/* Responsive Slider Navigation Arrows (top-right on mobile so headline never clips, side-centered on sm+) */}
                  {sliderArticles.length > 1 && (
                    <div className="contents">
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="Previous featured story"
                        className="absolute right-14 top-4 sm:right-auto sm:left-5 sm:top-1/2 sm:-translate-y-1/2 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#111111] shadow-md hover:bg-[#D71920] hover:text-white transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="h-4 w-4" strokeWidth={2.2} />
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label="Next featured story"
                        className="absolute right-4 top-4 sm:right-5 sm:top-1/2 sm:-translate-y-1/2 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#111111] shadow-md hover:bg-[#D71920] hover:text-white transition-colors cursor-pointer"
                      >
                        <ChevronRight className="h-4 w-4" strokeWidth={2.2} />
                      </button>
                    </div>
                  )}

                  {/* Foreground Story Content */}
                  <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-10 lg:px-16 lg:py-10 z-10">
                    <div className="max-w-2xl">
                      <span className="inline-block rounded bg-[#D71920] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white mb-3">
                        {activeArticle.category}
                      </span>

                      <h1 className="font-editorial text-2xl sm:text-3xl lg:text-[40px] font-bold leading-[1.12] text-white">
                        <a
                          href={activeArticle.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:underline decoration-[#D71920] decoration-2 underline-offset-4"
                        >
                          {activeArticle.title}
                        </a>
                      </h1>

                      <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-white/90 line-clamp-2 max-w-xl">
                        {activeArticle.excerpt}
                      </p>

                      <div className="mt-3.5 flex flex-wrap items-center gap-3 text-xs font-medium text-white/85 tabular-nums">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 opacity-90" aria-hidden="true" />
                          <span>{activeArticle.formattedDate}</span>
                        </span>
                        <span className="text-white/40" aria-hidden="true">|</span>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5 opacity-90" aria-hidden="true" />
                          <span>{activeArticle.readingTimeMinutes} min read</span>
                        </span>
                      </div>

                      <div className="mt-5">
                        <a
                          href={activeArticle.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-[#D71920] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#B51218] transition-colors whitespace-nowrap"
                        >
                          <span>Read Full Story</span>
                          <ArrowRight className="h-4 w-4" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Three Slider Indicators Below the Hero Card */}
                {sliderArticles.length > 1 && (
                  <div
                    className="mt-3 flex items-center justify-center gap-2"
                    role="tablist"
                    aria-label="Choose featured slide"
                  >
                    {sliderArticles.map((slide, idx) => {
                      const selected = idx === activeIndex;
                      return (
                        <button
                          key={slide.id}
                          type="button"
                          role="tab"
                          aria-selected={selected}
                          aria-label={`Slide ${idx + 1}: ${slide.title}`}
                          onClick={() => setActiveIndex(idx)}
                          className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                            selected
                              ? 'w-7 bg-[#D71920]'
                              : 'w-5 bg-neutral-300 hover:bg-neutral-400'
                          }`}
                        />
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right 32% (4 of 12 cols): Top Stories Sidebar */}
          <div className="lg:col-span-4">
            <TopStories
              articles={topStories}
              isLoading={isLoading}
              activeCategoryLabel={activeCategoryLabel}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
