import {
  PlaySquare,
  Megaphone,
  BarChart3,
  Monitor,
  ArrowRight,
} from 'lucide-react';

interface BeyondService {
  id: string;
  title: string;
  icon: typeof PlaySquare;
}

const BEYOND_SERVICES: BeyondService[] = [
  {
    id: 'content-video',
    title: 'Content & Video Production',
    icon: PlaySquare,
  },
  {
    id: 'brand-visibility',
    title: 'Brand Visibility',
    icon: Megaphone,
  },
  {
    id: 'performance-marketing',
    title: 'Performance Marketing',
    icon: BarChart3,
  },
  {
    id: 'digital-solutions',
    title: 'Digital Solutions',
    icon: Monitor,
  },
];

export function BeyondChanneliam() {
  return (
    <section
      id="beyond-channeliam"
      aria-labelledby="beyond-channeliam-heading"
      className="scroll-mt-14 bg-white py-4 sm:py-6"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-[#F1E2E3] bg-gradient-to-r from-[#FBF9F7] via-[#FDF6F6] to-[#FBEAED] px-6 py-6 sm:px-9 sm:py-7">
          {/* Subtle Decorative Curved Waves matching reference banner */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute right-0 bottom-0 h-full w-2/3 opacity-50"
            viewBox="0 0 800 220"
            fill="none"
            preserveAspectRatio="none"
          >
            <path
              d="M0 190C180 120 340 240 540 150C660 95 740 120 800 80V220H0V190Z"
              fill="#F5D5D8"
              fillOpacity="0.45"
            />
            <path
              d="M120 220C320 140 500 210 800 130V220H120Z"
              fill="#FFFFFF"
              fillOpacity="0.55"
            />
          </svg>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Left Heading */}
            <div className="lg:col-span-3">
              <h2
                id="beyond-channeliam-heading"
                className="font-editorial text-3xl sm:text-[36px] font-bold leading-[1.06] text-[#111111]"
              >
                Beyond
                <span className="block text-[#D71920]">Channeliam</span>
              </h2>
            </div>

            {/* Center Editorial Description + Outlined Red Pill CTA */}
            <div className="lg:col-span-4">
              <p className="text-sm leading-relaxed text-[#111111]/85 font-medium max-w-sm">
                More than news. A business media platform that informs,
                connects and creates real opportunities.
              </p>
              <div className="mt-4">
                <a
                  href="#business-advisory"
                  className="inline-flex items-center gap-2 rounded-full border border-[#D71920] bg-white px-5 py-2 text-xs sm:text-[13px] font-semibold text-[#D71920] hover:bg-[#D71920] hover:text-white transition-colors whitespace-nowrap shadow-xs"
                >
                  <span>Explore Beyond Channeliam</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Right: Four Compact Service Cards with Red Line Icons */}
            <div className="lg:col-span-5">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
                {BEYOND_SERVICES.map((service) => {
                  const Icon = service.icon;
                  return (
                    <div
                      key={service.id}
                      className="group flex flex-col items-center justify-center rounded-xl border border-white/90 bg-white px-2.5 py-4 text-center shadow-xs transition-all duration-150 hover:border-[#D71920] hover:-translate-y-0.5"
                    >
                      <Icon
                        className="h-7 w-7 text-[#D71920] mb-2.5 shrink-0"
                        strokeWidth={1.65}
                        aria-hidden="true"
                      />
                      <h3 className="font-sans text-[11.5px] font-bold leading-snug text-[#111111]">
                        {service.title}
                      </h3>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
