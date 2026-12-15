import Image from '@/components/OptimizedImage';
import { partnerAssets } from '@/components/komukuna-event/partner-assets';
import { HOME2_COPY } from '@/lib/homepage-data';

export default function Home2Partners() {
  const repeated = [...partnerAssets, ...partnerAssets];

  return (
    <section className="border-y border-[#E5DFEE] bg-white py-7 sm:py-9">
      <div className="mx-auto max-w-6xl px-4 text-center sm:px-8">
        <p className="text-xs font-semibold text-[#5B5568] sm:text-sm">{HOME2_COPY.partnersLabel}</p>
      </div>

      <div className="relative mt-5 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent sm:w-24" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent sm:w-24" />

        <div className="home2-marquee-track items-center gap-6 sm:gap-10">
          {repeated.map((partner, idx) => (
            <div
              key={`${partner.name}-${idx}`}
              className="flex h-12 shrink-0 items-center justify-center rounded-xl border border-[#E5DFEE] bg-[#FAF9FC] px-4 sm:h-14 sm:px-5"
            >
              <Image
                src={partner.logo}
                alt={partner.name}
                width={104}
                height={40}
                className="max-h-7 w-auto object-contain opacity-85 transition-opacity hover:opacity-100 sm:max-h-8"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
