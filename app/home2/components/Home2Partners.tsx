import Image from '@/components/OptimizedImage';
import Marquee from '@/components/home-shared/motion/Marquee';
import { partnerAssets } from '@/components/komukuna-event/partner-assets';

export default function Home2Partners() {
  return (
    <section className="border-y border-[#E5DFEE] bg-[#F3EFF7] py-10">
      <div className="mx-auto mb-6 flex max-w-6xl flex-col justify-between gap-1 px-4 sm:flex-row sm:items-end sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5D2E8E]">
          Dipercaya Instansi, Sekolah &amp; Event Terbaik
        </p>
        <p className="text-xs text-[#5B5568]">
          Jombang · Mojokerto · Corporate &amp; Wedding Partner
        </p>
      </div>

      <Marquee durationSec={44}>
        {partnerAssets.map((partner) => (
          <div
            key={partner.logo}
            className="flex h-14 w-32 shrink-0 items-center justify-center rounded-xl border border-[#E5DFEE] bg-white px-3.5 py-2 opacity-85 grayscale transition-[opacity,filter] duration-300 hover:opacity-100 hover:grayscale-0 sm:h-16 sm:w-36"
          >
            <Image
              src={partner.logo}
              alt={`Logo partner ${partner.name}`}
              width={112}
              height={48}
              sizes="112px"
              className="h-full w-full object-contain"
            />
          </div>
        ))}
      </Marquee>
    </section>
  );
}
