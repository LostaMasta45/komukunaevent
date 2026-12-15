import Image from '@/components/OptimizedImage';
import { partnerAssets } from '@/components/komukuna-event/partner-assets';
import { HOME1_COPY } from '@/lib/homepage-data';

export default function Home1Partners() {
  const repeated = [...partnerAssets, ...partnerAssets];

  return (
    <section className="border-y border-white/10 bg-[#131119] py-8 sm:py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="mb-5 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F596BA]">
            {HOME1_COPY.partnersEyebrow}
          </p>
          <p className="text-xs text-[#A7A3B2] sm:text-sm">{HOME1_COPY.partnersHeading}</p>
        </div>
      </div>

      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#131119] to-transparent sm:w-24" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#131119] to-transparent sm:w-24" />

        <div className="home1-marquee-track items-center gap-6 sm:gap-10">
          {repeated.map((partner, idx) => (
            <div
              key={`${partner.name}-${idx}`}
              className="flex h-12 shrink-0 items-center justify-center rounded-xl border border-white/8 bg-white/[0.03] px-4 sm:h-14 sm:px-5"
            >
              <Image
                src={partner.logo}
                alt={partner.name}
                width={104}
                height={40}
                className="max-h-7 w-auto object-contain opacity-80 brightness-110 transition-opacity hover:opacity-100 sm:max-h-8"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
