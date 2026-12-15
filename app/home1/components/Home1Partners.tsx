import Image from '@/components/OptimizedImage';
import Marquee from '@/components/home-shared/motion/Marquee';
import { partnerAssets } from '@/components/komukuna-event/partner-assets';

export default function Home1Partners() {
  return (
    <section className="border-y border-white/10 bg-[#0D0D10] py-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 mb-7 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <p className="home1-mono text-[11px] uppercase tracking-[0.22em] text-[#D8C39E]">
          Dipercaya Instansi &amp; Event Terbaik
        </p>
        <p className="text-xs text-[#A19E95]">
          Corporate · Pemerintah Daerah · Sekolah · Wedding Venue Jombang &amp; Mojokerto
        </p>
      </div>

      <Marquee durationSec={42}>
        {partnerAssets.map((partner) => (
          <div
            key={partner.logo}
            className="group flex h-16 w-36 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.92] px-4 py-2.5 opacity-75 grayscale transition-[opacity,filter,transform] duration-300 hover:opacity-100 hover:grayscale-0"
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
