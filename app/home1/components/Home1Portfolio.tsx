'use client';

import { useMemo, useState } from 'react';
import { ArrowUpRight, Layers } from 'lucide-react';
import Image from '@/components/OptimizedImage';
import MediaLightboxModal from '@/components/home-shared/MediaLightboxModal';
import type { PhotoboothItemProps } from '@/components/komukuna-event/BentoGridSpotlight';
import { CURATED_PORTFOLIO_ITEMS, HOME1_COPY } from '@/lib/homepage-data';

type FilterKey = 'all' | 'wedding' | 'school' | 'party';

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'Semua Acara' },
  { key: 'wedding', label: 'Wedding' },
  { key: 'school', label: 'Wisuda & Sekolah' },
  { key: 'party', label: 'Birthday' },
];

function matchCategory(item: PhotoboothItemProps, filter: FilterKey): boolean {
  if (filter === 'all') return true;
  const text = `${item.title} ${item.subtitle ?? ''} ${item.badge ?? ''}`.toLowerCase();
  if (filter === 'wedding') return text.includes('wedding');
  if (filter === 'school') return text.includes('smpit') || text.includes('sdit') || text.includes('graduation') || text.includes('school');
  return text.includes('birthday') || text.includes('photostrip');
}

export default function Home1Portfolio() {
  const [filter, setFilter] = useState<FilterKey>('all');
  const [selected, setSelected] = useState<PhotoboothItemProps | null>(null);

  const items = useMemo(
    () => CURATED_PORTFOLIO_ITEMS.filter((item) => matchCategory(item, filter)),
    [filter],
  );

  return (
    <section id="galeri" className="border-t border-white/10 bg-[#0F0F0F] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F596BA]">
              {HOME1_COPY.portfolioEyebrow}
            </p>
            <h2 className="mt-2 text-[clamp(1.65rem,4.5vw,2.85rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-white">
              {HOME1_COPY.portfolioHeading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A7A3B2] sm:text-base">
              {HOME1_COPY.portfolioSub}
            </p>
          </div>

          {/* Filter Pills — Clean wrap on mobile */}
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => {
              const active = filter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setFilter(f.key)}
                  className={`min-h-11 rounded-full border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    active
                      ? 'border-[#E85C90] bg-[#E85C90] text-white'
                      : 'border-white/12 bg-white/[0.03] text-[#D1CDD9] hover:border-white/30 hover:text-white'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelected(item)}
              data-cursor="INSPECT"
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#16141C] text-left transition-colors hover:border-[#E85C90]/60"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#1D1928]">
                <Image
                  src={item.printImage ?? item.templateImage}
                  alt={item.title}
                  fill
                  sizes="(max-width: 639px) 92vw, (max-width: 1024px) 46vw, 24vw"
                  quality={72}
                  className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
                {item.badge && (
                  <span className="absolute top-3 left-3 rounded-full bg-black/65 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#F596BA] backdrop-blur-sm">
                    {item.badge}
                  </span>
                )}
                <span className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/65 text-white backdrop-blur-sm transition-colors group-hover:bg-[#E85C90]">
                  <ArrowUpRight size={16} />
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-4">
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-bold text-white sm:text-base">
                    {item.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-[#A7A3B2]">
                    {item.subtitle ?? 'Photobooth Unlimited 4R'}
                  </p>
                </div>
                <div className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#B695F5]">
                  <Layers size={12} />
                  Cetak · Template · Raw · BTS
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <MediaLightboxModal
        payload={selected ? { kind: 'album', album: selected } : null}
        onClose={() => setSelected(null)}
        theme="dark"
      />
    </section>
  );
}
