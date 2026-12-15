import { Aperture, Check } from 'lucide-react';
import OnDemandVideo from '@/components/komukuna-event/OnDemandVideo';
import TiltCard from '@/components/home-shared/motion/TiltCard';
import Reveal from '@/components/home-shared/motion/Reveal';
import { cloudinaryVideoboothVideos } from '@/lib/cloudinary-videos';
import { VIDEOBOOTH_FEATURES } from '@/lib/homepage-data';

export default function Home1Videobooth() {
  return (
    <section
      id="videobooth"
      className="home1-section-defer relative overflow-hidden border-y border-white/10 bg-[#131318] py-16 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(45% 55% at 22% 50%, rgba(93,46,142,0.22) 0%, transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left: 3D Tilt Vertical 360 Cinema Frame */}
          <div className="min-w-0 lg:col-span-5">
            <TiltCard maxTilt={6} cursorLabel="PLAY 360°" className="mx-auto max-w-[300px] sm:max-w-[330px]">
              <div className="relative rounded-[2rem] border border-white/15 bg-[#0F0F0F] p-2.5 shadow-[0_24px_60px_rgba(0,0,0,0.7)]">
                <div className="relative aspect-[9/16] overflow-hidden rounded-[1.5rem] bg-black">
                  <OnDemandVideo
                    src={cloudinaryVideoboothVideos['majapahit-run']}
                    poster="/komukuna-event/hero-bg.jpg"
                    title="360 Videobooth Komukuna"
                    sizes="(max-width: 639px) 280px, 320px"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between px-2 pb-1">
                  <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-white">
                    <span className="home1-tally-dot h-2 w-2 rounded-full bg-[#E85C90]" />
                    360° Slow-Mo
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B695F5]">
                    Viral Ready
                  </span>
                </div>
              </div>
            </TiltCard>
          </div>

          {/* Right: Editorial Copy & Specs */}
          <div className="min-w-0 lg:col-span-7">
            <Reveal>
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#B695F5]">
                <Aperture size={14} className="text-[#E85C90]" />
                02 · 360° Videobooth Cinema
              </p>

              <h2 className="mt-3 text-[clamp(1.75rem,4.8vw,3.25rem)] font-bold leading-[1.12] tracking-[-0.025em] text-white text-balance">
                Video Slow-Mo.{' '}
                <span className="bg-gradient-to-r from-[#F596BA] to-[#B695F5] bg-clip-text text-transparent">
                  Musik Custom.
                </span>{' '}
                Langsung Share.
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#A7A3B2] sm:text-base">
                Tingkatkan level acara Anda dengan video slow-motion 360 derajat ala red carpet. Hasil video langsung siap diunduh tamu via QR Code tepat setelah turun dari panggung.
              </p>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {VIDEOBOOTH_FEATURES.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-2xl border border-white/10 bg-[#181820] p-4 transition-colors duration-200 hover:border-[#E85C90]/40"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E85C90]/15 text-[#F596BA]">
                      <Check size={14} strokeWidth={2.5} />
                    </span>
                    <span className="text-xs font-medium leading-snug text-[#ECE9F2] sm:text-sm">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
