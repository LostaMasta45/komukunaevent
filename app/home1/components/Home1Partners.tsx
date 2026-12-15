import Image from '@/components/OptimizedImage';
import Marquee from '@/components/home-shared/motion/Marquee';
import { partnerAssets } from '@/components/komukuna-event/partner-assets';

export default function Home1Partners() {
  return (
    <section className="border-y border-white/10 bg-[#131318] py-10 sm:py-12">
      <div className="mx-auto mb-6 flex max-w-6xl flex-col justify-between gap-1.5 px-4 sm:flex-row sm:items-end sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F596BA]">
          Dipercaya Instansi &amp; Event Terbaik
        </p>
        <p className="text-xs text-[#A7A3B2]">
          Corporate · Pemerintah Daerah · Sekolah · Wedding Jombang &amp; Mojokerto
        </p>
      </div>

      <Marquee durationSec={42}>
        {partnerAssets.map((partner) => (
          <div
            key={partner.logo}
            className="flex h-14 w-32 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.94] px-3.5 py-2 opacity-80 grayscale transition-[opacity,filter] duration-300 hover:opacity-100 hover:grayscale-0 sm:h-16 sm:w-36"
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
