import { ArrowRight } from 'lucide-react';
import { NewsCard } from './NewsCard';
import type { NewsArticle } from '../../types/news';

interface TopStoriesProps {
  articles: NewsArticle[];
  isLoading: boolean;
  activeCategoryLabel: string;
}

export function TopStories({
  articles,
  isLoading,
  activeCategoryLabel,
}: TopStoriesProps) {
  return (
    <aside aria-label="Top Stories" className="flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <span
            className="inline-block h-5 w-1 rounded-full bg-[#D71920]"
            aria-hidden="true"
          />
          <h2 className="font-sans text-lg sm:text-xl font-bold text-[#111111] tracking-tight">
            {activeCategoryLabel === 'All'
              ? 'Top Stories'
              : `Top in ${activeCategoryLabel}`}
          </h2>
        </div>

        <a
          href="https://en.channeliam.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#D71920] hover:underline whitespace-nowrap"
        >
          <span>View All</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>

      {isLoading ? (
        <div
          className="space-y-4"
          aria-busy="true"
          aria-label="Loading top stories"
        >
          {[1, 2, 3].map((slot) => (
            <div key={slot} className="flex gap-3.5 animate-pulse py-1">
              <div className="h-24 w-32 bg-[#F2F2F2] rounded-xl shrink-0" />
              <div className="flex-1 space-y-2 py-2">
                <div className="h-4 w-full bg-[#F2F2F2] rounded" />
                <div className="h-4 w-4/5 bg-[#F2F2F2] rounded" />
                <div className="h-3 w-1/2 bg-[#F2F2F2] rounded" />
              </div>
            </div>
          ))}
        </div>
      ) : articles.length === 0 ? (
        <div className="py-10 text-center border border-neutral-200 rounded-xl bg-[#FAF9F7]">
          <p className="text-sm font-medium text-neutral-600">
            No additional top stories match the current filter.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {articles.slice(0, 3).map((article, idx) => (
            <NewsCard key={article.id} article={article} index={idx} />
          ))}
        </div>
      )}
    </aside>
  );
}
