import { Check, Infinity as InfinityIcon, Image as ImageIcon, PencilRuler, Type, X } from 'lucide-react';
import Image from '@/components/OptimizedImage';
import SpotlightCard from '@/components/home-shared/motion/SpotlightCard';
import Reveal from '@/components/home-shared/motion/Reveal';
import { UNLIMITED_CONTRAST, USP_ITEMS } from '@/lib/homepage-data';

const ICONS = [InfinityIcon, PencilRuler, Type, ImageIcon];

export default function Home1USP() {
  return (
    <section id="usp" className="home1-section-defer bg-[#0F0F0F] py-16 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="min-w-0 space-y-7 lg:col-span-6">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F596BA]">
                03 · Custom Design &amp; True Unlimited
              </p>
              <h2 className="mt-3 text-[clamp(1.75rem,4.5vw,3rem)] font-bold leading-[1.12] tracking-[-0.025em] text-white text-balance">
                Bukan Sekadar Tempel Logo.{' '}
                <span className="text-[#E85C90]">Template Eksklusif</span> Sesuai Tema Acara.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#A7A3B2] sm:text-base">
                Kami tidak hanya mencetak foto; kami merancang souvenir bermerek yang menyatu dengan identitas wedding, wisuda, maupun corporate event Anda.
              </p>
            </Reveal>

            <div className="grid gap-3.5 sm:grid-cols-2">
              {USP_ITEMS.map((item, idx) => {
                const Icon = ICONS[idx] || InfinityIcon;
                return (
                  <SpotlightCard
                    key={item.id}
                    spotlightColor="rgba(232, 92, 144, 0.14)"
                    className="rounded-2xl border border-white/10 bg-[#16161C] p-5 transition-colors duration-200 hover:border-[#E85C90]/40"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#5D2E8E]/40 bg-[#5D2E8E]/20 text-[#F596BA]">
                      <Icon size={18} />
                    </div>
                    <h3 className="mt-3.5 text-sm font-bold text-white sm:text-base">{item.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#A7A3B2]">{item.desc}</p>
                  </SpotlightCard>
                );
              })}
            </div>
          </div>

          <div className="min-w-0 space-y-5 lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-white/12 bg-[#16161C] p-4 sm:p-5">
              <div className="overflow-hidden rounded-2xl bg-[#0F0F0F]">
                <Image
                  src="/komukuna-event/template-showcase.png"
                  alt="Komukuna Custom Templates Showcase"
                  width={1200}
                  height={1000}
                  sizes="(max-width: 768px) 92vw, 540px"
                  quality={75}
                  className="h-auto w-full object-contain"
                />
              </div>
              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 px-1">
                <span className="text-xs font-semibold text-[#F596BA]">
                  100% Custom Frame Design
                </span>
                <span className="text-xs text-[#A7A3B2]">4R · Photostrip · Video 360°</span>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-red-400/20 bg-red-950/20 p-4">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-300">
                  <X size={14} /> Vendor Lain
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-red-100/80">
                  {UNLIMITED_CONTRAST.otherVendor}
                </p>
              </div>
              <div className="rounded-2xl border border-[#E85C90]/40 bg-[#E85C90]/10 p-4">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F596BA]">
                  <Check size={14} className="text-[#E85C90]" /> Komukuna Booth
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-white">
                  {UNLIMITED_CONTRAST.komukuna}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
