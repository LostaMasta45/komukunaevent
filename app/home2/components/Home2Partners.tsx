import Image from '@/components/OptimizedImage';
import Marquee from '@/components/home-shared/motion/Marquee';
import { partnerAssets } from '@/components/komukuna-event/partner-assets';

export default function Home2Partners() {
  return (
    <section className="border-y border-[#E2D9C8] bg-[#EFE9DC] py-10">
      <div className="mx-auto mb-6 flex max-w-6xl flex-col justify-between gap-1 px-5 sm:flex-row sm:items-end sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8E244D]">
          Dipercaya Instansi, Sekolah &amp; Event Terbaik
        </p>
        <p className="text-xs text-[#635C54]">
          Jombang · Mojokerto · Corporate &amp; Wedding Partner
        </p>
      </div>

      <Marquee durationSec={44}>
        {partnerAssets.map((partner) => (
          <div
            key={partner.logo}
            className="flex h-16 w-36 shrink-0 items-center justify-center rounded-xl border border-[#E2D9C8] bg-[#FDFBF7] px-4 py-2.5 opacity-80 grayscale transition-[opacity,filter] duration-300 hover:opacity-100 hover:grayscale-0"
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
