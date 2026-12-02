import { Calendar } from 'lucide-react';
import { EditorialImage } from '../common/EditorialImage';
import type { NewsArticle } from '../../types/news';

interface NewsCardProps {
  article: NewsArticle;
  index: number;
}

export function NewsCard({ article, index }: NewsCardProps) {
  return (
    <article className="group">
      <a
        href={article.url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-start gap-3.5 focus-visible:outline-2 rounded-xl p-1 -m-1 hover:bg-[#FAF9F7] transition-colors"
      >
        <div className="relative h-22 w-28 sm:h-24 sm:w-32 shrink-0 overflow-hidden rounded-xl bg-[#F2F2F2]">
          <EditorialImage
            src={article.featuredImage}
            alt={article.imageAlt}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <span className="sr-only">Story {index + 1}</span>
        </div>

        <div className="flex-1 min-w-0 pt-0.5">
          <h3 className="font-sans text-[15px] font-bold leading-snug text-[#111111] group-hover:text-[#D71920] transition-colors line-clamp-2">
            {article.title}
          </h3>
          <div className="mt-2 flex items-center gap-1.5 text-xs text-neutral-500 tabular-nums">
            <Calendar className="h-3.5 w-3.5 shrink-0 text-neutral-400" aria-hidden="true" />
            <span>
              {article.readingTimeMinutes} min read · {article.formattedDate}
            </span>
          </div>
        </div>
      </a>
    </article>
  );
}
