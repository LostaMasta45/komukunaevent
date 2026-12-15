'use client';

import { useId, useState } from 'react';
import { ArrowRight, Minus, Plus } from 'lucide-react';
import Reveal from '@/components/home-shared/motion/Reveal';
import HomeBookingTrigger from '@/components/home-shared/HomeBookingTrigger';
import { BOOKING_STEPS, FAQ_ITEMS } from '@/lib/homepage-data';

export default function Home2ProcessFaq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const faqId = useId();

  return (
    <>
      <section className="home2-section-defer border-t border-[#E5DFEE] bg-[#F3EFF7] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B83267]">
              Cara Booking Mudah
            </p>
            <h2 className="mt-2.5 text-[clamp(1.75rem,4.5vw,3rem)] font-bold tracking-[-0.025em] text-[#14121A]">
              4 Langkah Menuju <span className="text-[#5D2E8E]">Momen Tak Terlupakan</span>.
            </h2>
          </Reveal>

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {BOOKING_STEPS.map((step) => (
              <div
                key={step.num}
                className="flex flex-col justify-between rounded-2xl border border-[#E5DFEE] bg-white p-6"
              >
                <span className="text-sm font-extrabold tracking-[0.12em] text-[#E85C90] tabular-nums">
                  {step.num}
                </span>
                <div className="mt-5">
                  <h3 className="text-base font-bold text-[#14121A]">{step.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#5B5568] sm:text-sm">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="home2-section-defer border-t border-[#E5DFEE] bg-[#FAF9FC] py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B83267]">
              Pertanyaan Umum
            </p>
            <h2 className="mt-2.5 text-[clamp(1.75rem,4.5vw,3rem)] font-bold tracking-[-0.025em] text-[#14121A]">
              Hal Teknis Sebelum Acara
            </h2>
          </div>

          <div className="mt-9 divide-y divide-[#E5DFEE] border-y border-[#E5DFEE]">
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
                      className="flex w-full items-center justify-between gap-4 py-5 text-left text-sm font-bold text-[#14121A] transition-colors hover:text-[#5D2E8E] sm:text-base"
                    >
                      <span>{faq.q}</span>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E5DFEE] bg-white text-[#5D2E8E]">
                        {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`${faqId}-a-${idx}`}
                    role="region"
                    aria-labelledby={`${faqId}-q-${idx}`}
                    hidden={!isOpen}
                    className="pb-5 pr-4 text-sm leading-relaxed text-[#5B5568] sm:pr-8"
                  >
                    {faq.a}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-14 rounded-3xl bg-[#0F0F0F] p-7 text-center text-white sm:p-11">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F596BA]">
              Slot Tanggal Terbatas Setiap Bulan
            </p>
            <h3 className="mt-3 text-[clamp(1.5rem,4vw,2.75rem)] font-bold tracking-[-0.025em] text-white text-balance">
              Siap abadikan senyum terbaik di acara Anda?
            </h3>
            <p className="mx-auto mt-3 max-w-md text-sm text-[#A7A3B2]">
              Tanyakan ketersediaan tanggal dan kunci harga promo hemat Rp 500.000 sekarang juga.
            </p>
            <div className="mt-6">
              <HomeBookingTrigger className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#E85C90] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#d64a7e]">
                Cek Jadwal &amp; Konsultasi Gratis
                <ArrowRight size={16} />
              </HomeBookingTrigger>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
