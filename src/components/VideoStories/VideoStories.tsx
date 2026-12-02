import { useState, useEffect } from 'react';
import { Play, ArrowRight, X, ExternalLink } from 'lucide-react';
import { VIDEO_STORIES } from '../../data/videos';
import { EditorialImage } from '../common/EditorialImage';
import type { VideoStory } from '../../types/news';

export function VideoStories() {
  const [selectedVideo, setSelectedVideo] = useState<VideoStory | null>(null);

  const featuredVideo = VIDEO_STORIES[0];
  const secondaryVideos = VIDEO_STORIES.slice(1, 3);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setSelectedVideo(null);
      }
    }
    if (selectedVideo) {
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [selectedVideo]);

  return (
    <div id="video-stories" className="scroll-mt-16 flex flex-col">
      {/* Header Row matching visual reference */}
      <div className="flex items-start justify-between gap-4 mb-4">
        <div>
          <div className="flex items-center gap-3">
            <h2
              id="video-stories-heading"
              className="font-sans text-xl sm:text-2xl font-bold text-[#111111] tracking-tight"
            >
              Channeliam Video Stories
            </h2>
            <span className="h-[2px] w-10 bg-[#D71920]" aria-hidden="true" />
          </div>
          <p className="mt-1 text-xs sm:text-sm text-neutral-600">
            Insights, founder journeys and business stories from India.
          </p>
        </div>

        <a
          href="https://www.youtube.com/channel/UCS6gyG00zj3gfWkt9Z3GgxA"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#D71920] hover:underline whitespace-nowrap shrink-0 mt-1"
        >
          <span>View All Videos</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>

      {/* 1 Large Featured Video + 2 Smaller Stacked Videos */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-stretch flex-1">
        {featuredVideo && (
          <article className="sm:col-span-8 group relative flex flex-col justify-end min-h-[250px] sm:min-h-[275px] overflow-hidden rounded-2xl bg-[#111111]">
            <div className="absolute inset-0">
              <EditorialImage
                src={featuredVideo.thumbnail}
                alt={featuredVideo.thumbnailAlt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/15"
                aria-hidden="true"
              />
            </div>

            {/* Centered Play Button matching reference */}
            <button
              type="button"
              onClick={() => setSelectedVideo(featuredVideo)}
              aria-label={`Play video: ${featuredVideo.title}`}
              className="absolute inset-0 m-auto z-20 flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#D71920] shadow-lg transition-transform duration-200 hover:scale-105 cursor-pointer"
            >
              <Play className="h-5 w-5 fill-current ml-0.5" />
            </button>

            <div className="relative z-10 flex items-end justify-between gap-3 p-4 sm:p-5">
              <h3 className="font-sans text-sm sm:text-base font-bold leading-snug text-white line-clamp-2">
                <button
                  type="button"
                  onClick={() => setSelectedVideo(featuredVideo)}
                  className="text-left hover:underline cursor-pointer"
                >
                  {featuredVideo.title}
                </button>
              </h3>
              <span className="shrink-0 inline-flex items-center gap-1 rounded bg-black/75 px-2 py-0.5 text-[11px] font-semibold text-white tabular-nums">
                <Play className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
                <span>{featuredVideo.duration}</span>
              </span>
            </div>
          </article>
        )}

        <div className="sm:col-span-4 flex flex-row sm:flex-col gap-3.5">
          {secondaryVideos.map((video) => (
            <article
              key={video.id}
              className="group relative flex-1 min-h-[120px] sm:min-h-[128px] overflow-hidden rounded-2xl bg-[#111111]"
            >
              <EditorialImage
                src={video.thumbnail}
                alt={video.thumbnailAlt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors"
                aria-hidden="true"
              />
              <button
                type="button"
                onClick={() => setSelectedVideo(video)}
                aria-label={`Play video: ${video.title}`}
                className="absolute inset-0 m-auto flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#D71920] shadow-md transition-transform duration-150 group-hover:scale-105 cursor-pointer"
              >
                <Play className="h-4 w-4 fill-current ml-0.5" />
              </button>
              <span className="absolute bottom-2 right-2 rounded bg-black/75 px-1.5 py-0.5 text-[10px] font-semibold text-white tabular-nums">
                {video.duration}
              </span>
            </article>
          ))}
        </div>
      </div>

      {/* Accessible Video Story Preview Modal */}
      {selectedVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-modal-title"
        >
          <div
            className="fixed inset-0"
            onClick={() => setSelectedVideo(null)}
            aria-hidden="true"
          />
          <div className="relative z-10 w-full max-w-2xl bg-white border border-neutral-200 rounded-2xl overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between border-b border-neutral-200 px-6 py-4 bg-[#FAF9F7]">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#D71920]">
                {selectedVideo.category} · {selectedVideo.duration}
              </span>
              <button
                type="button"
                onClick={() => setSelectedVideo(null)}
                aria-label="Close video preview"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 bg-white text-[#111111] hover:border-[#111111] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative aspect-video bg-[#111111]">
              <EditorialImage
                src={selectedVideo.thumbnail}
                alt={selectedVideo.thumbnailAlt}
                className="h-full w-full object-cover opacity-85"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/45 p-6 text-center">
                <span className="mb-3 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#D71920] text-white">
                  <Play className="h-6 w-6 fill-current ml-0.5" />
                </span>
                <p className="text-xs font-semibold uppercase tracking-widest text-white/90">
                  Channeliam Studio Feature
                </p>
                <a
                  href={selectedVideo.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 bg-white px-5 py-2.5 text-xs font-semibold text-[#111111] rounded-full hover:bg-[#D71920] hover:text-white transition-colors"
                >
                  <span>Watch Full Video on Channeliam</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="p-6">
              <h3
                id="video-modal-title"
                className="font-editorial text-xl sm:text-2xl font-bold text-[#111111]"
              >
                {selectedVideo.title}
              </h3>
              <p className="mt-2 text-xs font-medium text-neutral-500">
                {selectedVideo.speaker} · Published {selectedVideo.publishedDate}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                {selectedVideo.summary}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
