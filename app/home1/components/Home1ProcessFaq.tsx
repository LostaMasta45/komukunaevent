'use client';

import { useId, useState } from 'react';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import Reveal from '@/components/home-shared/motion/Reveal';
import Magnetic from '@/components/home-shared/motion/Magnetic';
import HomeBookingTrigger from '@/components/home-shared/HomeBookingTrigger';
import { BOOKING_STEPS, FAQ_ITEMS } from '@/lib/homepage-data';

export default function Home1ProcessFaq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const faqId = useId();

  return (
    <>
      <section className="home1-section-defer border-t border-white/10 bg-[#131318] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F596BA]">
                  06 · Cara Booking Mudah
                </p>
                <h2 className="mt-2.5 text-[clamp(1.75rem,4.5vw,3rem)] font-bold tracking-[-0.025em] text-white">
                  Empat Langkah Sederhana.
                </h2>
              </div>
              <p className="max-w-sm text-sm text-[#A7A3B2]">
                Dari cek tanggal sampai kru siap 60 menit sebelum acara — semua ditangani rapi.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {BOOKING_STEPS.map((step) => (
              <div
                key={step.num}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#16161C] p-6"
              >
                <span className="text-xs font-bold tracking-[0.14em] text-[#E85C90] tabular-nums">
                  LANGKAH {step.num}
                </span>
                <div className="mt-6">
                  <h3 className="text-base font-bold text-white">{step.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#A7A3B2] sm:text-sm">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="home1-section-defer border-t border-white/10 bg-[#0F0F0F] py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F596BA]">
              07 · Pertanyaan Umum
            </p>
            <h2 className="mt-2.5 text-[clamp(1.75rem,4.5vw,3rem)] font-bold tracking-[-0.025em] text-white">
              Hal Teknis Sebelum Acara
            </h2>
          </div>

          <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
            {FAQ_ITEMS.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={faq.q}>
                  <h3>
                    <button
                      type="button"
                      id={`${faqId}-q-${idx}`}
                      aria-expanded={isOpen}
                      aria-controls={`${faqId}-a-${idx}`}
                      onClick={() => setOpenIdx(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left text-sm font-semibold text-white transition-colors hover:text-[#F596BA] sm:text-base"
                    >
                      <span>{faq.q}</span>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 text-[#F596BA]">
                        {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`${faqId}-a-${idx}`}
                    role="region"
                    aria-labelledby={`${faqId}-q-${idx}`}
                    hidden={!isOpen}
                    className="pb-5 pr-4 text-sm leading-relaxed text-[#A7A3B2] sm:pr-10"
                  >
                    {faq.a}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-14 rounded-3xl border border-[#E85C90]/30 bg-gradient-to-br from-[#181622] to-[#131318] p-7 text-center sm:p-11">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F596BA]">
              Slot Event Terbatas Setiap Bulan
            </p>
            <h3 className="mt-3 text-[clamp(1.5rem,4vw,2.75rem)] font-bold tracking-[-0.025em] text-white text-balance">
              Siap abadikan momen terbaik acara Anda?
            </h3>
            <p className="mx-auto mt-3 max-w-lg text-sm text-[#A7A3B2]">
              Kunci harga promo hemat Rp 500.000 dan amankan jadwal event di Jombang &amp; Mojokerto sekarang juga.
            </p>
            <div className="mt-6">
              <Magnetic>
                <HomeBookingTrigger className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#E85C90] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#d64a7e]">
                  Cek Tanggal &amp; Konsultasi Gratis
                  <ArrowUpRight size={16} />
                </HomeBookingTrigger>
              </Magnetic>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
