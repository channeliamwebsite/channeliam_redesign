import { useState } from 'react';
import {
  Calendar,
  MapPin,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
} from 'lucide-react';
import { UPCOMING_EVENTS } from '../../data/events';
import { EditorialImage } from '../common/EditorialImage';

export function UpcomingEvents() {
  const [activeIndex, setActiveIndex] = useState(0);
  const totalEvents = UPCOMING_EVENTS.length;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? totalEvents - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % totalEvents);
  };

  const currentEvent = UPCOMING_EVENTS[activeIndex];

  return (
    <div id="upcoming-events" className="scroll-mt-16 flex flex-col">
      {/* Header Row matching visual reference */}
      <div className="flex items-start justify-between gap-4 mb-4">
        <div>
          <div className="flex items-center gap-3">
            <h2
              id="upcoming-events-heading"
              className="font-sans text-xl sm:text-2xl font-bold text-[#111111] tracking-tight"
            >
              Upcoming Events
            </h2>
            <span className="h-[2px] w-10 bg-[#D71920]" aria-hidden="true" />
          </div>
          <p className="mt-1 text-xs sm:text-sm text-neutral-600">
            Conferences, summits and platform initiatives for changemakers.
          </p>
        </div>

        <a
          href="https://shepower.in"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#D71920] hover:underline whitespace-nowrap shrink-0 mt-1"
        >
          <span>View All Events</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>

      {/* Horizontal Dual-Panel Event Slider */}
      <div
        className="relative"
        aria-roledescription="carousel"
        aria-label="Upcoming Channeliam events"
      >
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous upcoming event"
          className="absolute -left-2.5 sm:-left-3.5 top-1/2 -translate-y-1/2 z-20 inline-flex h-8 w-8 items-center justify-center rounded-full border border-neutral-200 bg-white text-[#111111] shadow-md hover:border-[#D71920] hover:bg-[#D71920] hover:text-white transition-colors cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next upcoming event"
          className="absolute -right-2.5 sm:-right-3.5 top-1/2 -translate-y-1/2 z-20 inline-flex h-8 w-8 items-center justify-center rounded-full border border-neutral-200 bg-white text-[#111111] shadow-md hover:border-[#D71920] hover:bg-[#D71920] hover:text-white transition-colors cursor-pointer"
        >
          <ChevronRight className="h-4 w-4" />
        </button>

        <div className="grid grid-cols-12 overflow-hidden rounded-2xl shadow-sm min-h-[250px] sm:min-h-[275px]">
          {/* Left Event Poster / Official Image */}
          <div className="col-span-5 sm:col-span-6 relative bg-[#3D0720] overflow-hidden">
            <EditorialImage
              src={currentEvent.bannerImage}
              alt={currentEvent.bannerAlt}
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#380519]/95 via-[#380519]/40 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 text-white">
              <span className="inline-block rounded bg-[#D71920] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider mb-1.5">
                {currentEvent.category}
              </span>
              <h3 className="font-sans text-sm sm:text-base font-extrabold leading-tight uppercase tracking-tight">
                {currentEvent.title}
              </h3>
            </div>
          </div>

          {/* Right Burgundy Details Panel matching reference */}
          <div className="col-span-7 sm:col-span-6 bg-[#5C0B24] p-5 sm:p-6 flex flex-col justify-between text-white">
            <div className="space-y-3 pt-1">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-white/75">
                {currentEvent.subtitle}
              </p>
              <div className="space-y-2.5 text-xs sm:text-sm font-medium text-white">
                <div className="flex items-center gap-2.5 tabular-nums">
                  <Calendar
                    className="h-4 w-4 shrink-0 text-white/85"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>{currentEvent.date}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <MapPin
                    className="h-4 w-4 shrink-0 text-white/85"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>{currentEvent.location}</span>
                </div>
              </div>
              <p className="text-xs leading-relaxed text-white/80 line-clamp-3">
                {currentEvent.description}
              </p>
            </div>

            <div className="mt-4">
              <a
                href={currentEvent.registrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 sm:px-5 py-2 text-xs font-bold text-[#D71920] hover:bg-[#FAF9F7] transition-colors whitespace-nowrap shadow-xs"
              >
                <span>{currentEvent.ctaLabel}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Event Indicators below card */}
      <div
        className="mt-3.5 flex items-center justify-center gap-2"
        role="tablist"
        aria-label="Select upcoming event"
      >
        {UPCOMING_EVENTS.map((ev, idx) => {
          const selected = idx === activeIndex;
          return (
            <button
              key={ev.id}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-label={`Event ${idx + 1}: ${ev.title}`}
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
    </div>
  );
}
