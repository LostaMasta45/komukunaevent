import { Aperture, Check } from 'lucide-react';
import OnDemandVideo from '@/components/komukuna-event/OnDemandVideo';
import TiltCard from '@/components/home-shared/motion/TiltCard';
import Reveal from '@/components/home-shared/motion/Reveal';
import { cloudinaryVideoboothVideos } from '@/lib/cloudinary-videos';
import { VIDEOBOOTH_FEATURES } from '@/lib/homepage-data';

export default function Home2Videobooth() {
  return (
    <section
      id="videobooth"
      className="home2-section-defer bg-[#1B1715] py-20 text-[#F6F2EA] sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Editorial Copy */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#D8C39E]">
                <Aperture size={14} /> 360° Videobooth Atelier
              </p>
              <h2 className="home2-serif mt-4 text-4xl leading-[1.02] text-[#FDFBF7] sm:text-6xl">
                Video Slow-Mo. <span className="italic text-[#D8C39E]">Musik Custom.</span> Langsung Share.
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#C9C1B4]">
                Ubah panggung acara Anda jadi momen red carpet. Hasil video 360° yang halus, sinematik, dan langsung siap diunduh tamu lewat QR Code tepat setelah turun dari panggung.
              </p>

              <div className="mt-8 grid gap-3.5 sm:grid-cols-2">
                {VIDEOBOOTH_FEATURES.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#D8C39E]/20 text-[#D8C39E]">
                      <Check size={12} strokeWidth={3} />
                    </span>
                    <span className="text-sm leading-snug text-[#EFE9DC]">{item}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right: 3D Tilt Vertical Reel */}
          <div className="lg:col-span-5">
            <TiltCard maxTilt={5} cursorLabel="PLAY 360°" className="mx-auto max-w-[320px]">
              <div className="rounded-[2.2rem] border border-[#D8C39E]/25 bg-[#120F0E] p-3 shadow-2xl">
                <div className="relative aspect-[9/16] overflow-hidden rounded-[1.6rem] bg-black">
                  <OnDemandVideo
                    src={cloudinaryVideoboothVideos['majapahit-run']}
                    poster="/komukuna-event/hero-bg.jpg"
                    title="360 Videobooth Komukuna"
                    sizes="(max-width: 639px) 296px, 320px"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between px-2 pb-1 text-[11px] uppercase tracking-[0.16em] text-[#D8C39E]">
                  <span>360° Slow-Motion</span>
                  <span>QR Instant</span>
                </div>
              </div>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  );
}
