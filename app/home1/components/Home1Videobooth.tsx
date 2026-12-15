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
      className="home1-section-defer relative overflow-hidden border-y border-white/10 bg-[#0D0D11] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(45% 55% at 22% 50%, rgba(232,92,144,0.09) 0%, transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: 3D Tilt Vertical 360 Cinema Frame */}
          <div className="lg:col-span-5">
            <TiltCard maxTilt={6} cursorLabel="PLAY 360°" className="mx-auto max-w-[330px]">
              <div className="relative rounded-[2.25rem] border border-white/15 bg-[#09090B] p-2.5 shadow-[0_30px_80px_rgba(0,0,0,0.75)]">
                <div className="relative aspect-[9/16] overflow-hidden rounded-[1.75rem] bg-black">
                  <OnDemandVideo
                    src={cloudinaryVideoboothVideos['majapahit-run']}
                    poster="/komukuna-event/hero-bg.jpg"
                    title="360 Videobooth Komukuna"
                    sizes="(max-width: 639px) 300px, 330px"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between px-2 pb-1">
                  <span className="home1-mono inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#F5F2EB]">
                    <span className="home1-tally-dot h-2 w-2 rounded-full bg-[#E85C90]" />
                    REC · 360° SLOW-MO
                  </span>
                  <span className="home1-mono text-[10px] tracking-[0.15em] text-[#D8C39E]">
                    VIRAL READY
                  </span>
                </div>
              </div>
            </TiltCard>
          </div>

          {/* Right: Editorial Copy & Specs */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="home1-mono inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#D8C39E]">
                <Aperture size={14} className="text-[#E85C90]" />
                02 · 360° Videobooth Cinema
              </p>

              <h2 className="home1-serif mt-4 text-4xl leading-[1.06] text-[#F5F2EB] sm:text-6xl">
                Video Slow-Mo. <span className="italic text-[#D8C39E]">Musik Custom.</span> Langsung Share.
              </h2>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#A19E95] sm:text-lg">
                Tingkatkan level acara Anda dengan video slow-motion 360 derajat ala red carpet selebriti. Hasil video langsung siap diunduh tamu via QR Code tepat setelah turun dari panggung.
              </p>

              <div className="mt-8 grid gap-3.5 sm:grid-cols-2">
                {VIDEOBOOTH_FEATURES.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-2xl border border-white/10 bg-[#14141A] p-4 transition-colors duration-200 hover:border-[#D8C39E]/40"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E85C90]/15 text-[#E85C90]">
                      <Check size={14} strokeWidth={2.5} />
                    </span>
                    <span className="text-sm leading-snug text-[#E8E4DB]">{item}</span>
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
