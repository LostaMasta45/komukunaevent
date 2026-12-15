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
      className="home2-section-defer bg-[#0F0F0F] py-16 text-white sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="min-w-0 lg:col-span-7">
            <Reveal>
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#F596BA]">
                <Aperture size={14} className="text-[#E85C90]" /> 360° Videobooth Studio
              </p>
              <h2 className="mt-3 text-[clamp(1.75rem,4.8vw,3.15rem)] font-bold leading-[1.12] tracking-[-0.025em] text-white text-balance">
                Video Slow-Mo.{' '}
                <span className="bg-gradient-to-r from-[#F596BA] to-[#B695F5] bg-clip-text text-transparent">
                  Musik Custom.
                </span>{' '}
                Langsung Share.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#A7A3B2] sm:text-base">
                Ubah panggung acara Anda jadi momen red carpet. Hasil video 360° yang halus, sinematik, dan langsung siap diunduh tamu lewat QR Code tepat setelah turun dari panggung.
              </p>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {VIDEOBOOTH_FEATURES.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-2xl border border-white/10 bg-[#16161C] p-4"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E85C90]/20 text-[#F596BA]">
                      <Check size={12} strokeWidth={3} />
                    </span>
                    <span className="text-xs font-medium leading-snug text-[#ECE9F2] sm:text-sm">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <TiltCard maxTilt={5} cursorLabel="PLAY 360°" className="mx-auto max-w-[300px] sm:max-w-[320px]">
              <div className="rounded-[2rem] border border-white/15 bg-[#16161C] p-2.5 shadow-2xl">
                <div className="relative aspect-[9/16] overflow-hidden rounded-[1.5rem] bg-black">
                  <OnDemandVideo
                    src={cloudinaryVideoboothVideos['majapahit-run']}
                    poster="/komukuna-event/hero-bg.jpg"
                    title="360 Videobooth Komukuna"
                    sizes="(max-width: 639px) 280px, 310px"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between px-2 pb-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F596BA]">
                  <span>360° Slow-Motion</span>
                  <span className="text-[#B695F5]">QR Instant</span>
                </div>
              </div>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  );
}
