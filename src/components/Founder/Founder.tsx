import { ArrowUpRight } from 'lucide-react';
import { EditorialImage } from '../common/EditorialImage';

export function Founder() {
  return (
    <section
      id="meet-our-founder"
      aria-labelledby="founder-section-heading"
      className="scroll-mt-14 bg-white py-8 sm:py-12 border-b border-neutral-200"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Official Portrait in Warm Rounded-Arch Silhouette */}
          <div className="lg:col-span-4 flex justify-center lg:justify-start">
            <div className="relative w-full max-w-[330px] pt-3 px-3 pb-0 rounded-t-[170px] rounded-b-2xl bg-[#F2E2CC] shadow-xs overflow-hidden">
              <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-t-[158px] rounded-b-xl bg-[#1E2A3A]">
                <EditorialImage
                  src="/assets/official/nisha-portrait-1.png"
                  alt="Official portrait of Nisha Krishnan, Founder and Editor-in-Chief of Channeliam"
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </div>

          {/* Right: Editorial Founder Profile (Quotation section intentionally omitted per brief) */}
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-3 mb-2">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#D71920]">
                Meet Our Founder
              </span>
              <span className="h-[2px] w-9 bg-[#D71920]" aria-hidden="true" />
            </div>

            <h2
              id="founder-section-heading"
              className="font-editorial text-4xl sm:text-5xl font-bold text-[#111111] tracking-tight"
            >
              Nisha Krishnan
            </h2>

            <p className="mt-1.5 text-sm sm:text-base font-bold text-[#111111]">
              Founder &amp; Editor-in-Chief, Channeliam
            </p>

            <div className="mt-4 space-y-3 text-sm sm:text-[15px] leading-relaxed text-neutral-700 max-w-3xl">
              <p>
                A journalist with over 24 years of experience across print,
                television, and digital media, Nisha Krishnan founded{' '}
                <strong className="font-semibold text-[#111111]">
                  Channeliam.com
                </strong>{' '}
                in 2016 as an entrepreneurial multilingual business media
                platform.
              </p>
              <p className="text-neutral-600">
                Recipient of the{' '}
                <strong className="font-semibold text-[#111111]">
                  Laadly Media Award for Gender Sensitivity (2008)
                </strong>{' '}
                and the{' '}
                <strong className="font-semibold text-[#111111]">
                  Kerala State Media Award (2011)
                </strong>
                , she is an alumna of the{' '}
                <strong className="font-semibold text-[#111111]">
                  U.S. State Department’s IVLP
                </strong>{' '}
                program and leads flagship ecosystem platforms including She
                Power and I Am Startup Studio.
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-neutral-200 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs">
              <div>
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                  Journalism Tenure
                </span>
                <span className="mt-0.5 block font-bold text-[#111111]">
                  24+ Years Across Media
                </span>
              </div>
              <div>
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                  Channeliam Founded
                </span>
                <span className="mt-0.5 block font-bold text-[#111111]">
                  2016 · Multilingual Platform
                </span>
              </div>
              <div>
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                  Founder Profile
                </span>
                <a
                  href="https://iamnisha.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-0.5 inline-flex items-center gap-1 font-bold text-[#D71920] hover:underline"
                >
                  <span>iamnisha.in</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
