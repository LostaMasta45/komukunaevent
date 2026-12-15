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
      {/* 4-Step Darkroom Filmstrip */}
      <section className="home1-section-defer border-t border-white/10 bg-[#0D0D11] py-24 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="home1-mono text-xs uppercase tracking-[0.2em] text-[#D8C39E]">
                  06 · Booking Workflow
                </p>
                <h2 className="home1-serif mt-3 text-4xl text-[#F5F2EB] sm:text-5xl">
                  Empat Langkah <span className="italic text-[#D8C39E]">Sederhana</span>.
                </h2>
              </div>
              <p className="max-w-sm text-sm text-[#A19E95]">
                Dari cek tanggal sampai kru siap 60 menit sebelum acara — semua ditangani rapi.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BOOKING_STEPS.map((step) => (
              <div
                key={step.num}
                className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#111115] p-6"
              >
                <span className="home1-mono text-xs tracking-[0.2em] text-[#E85C90]">
                  FRAME {step.num}
                </span>
                <div className="mt-8">
                  <h3 className="text-lg font-semibold text-[#F5F2EB]">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A19E95]">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion + Closing Banner */}
      <section id="faq" className="home1-section-defer border-t border-white/10 bg-[#09090B] py-24 sm:py-28">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="text-center">
            <p className="home1-mono text-xs uppercase tracking-[0.2em] text-[#D8C39E]">
              07 · Pertanyaan Umum
            </p>
            <h2 className="home1-serif mt-3 text-4xl text-[#F5F2EB] sm:text-5xl">
              Hal Teknis yang Sering Ditanyakan
            </h2>
          </div>

          <div className="mt-12 divide-y divide-white/10 border-y border-white/10">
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
                      className="flex w-full items-center justify-between gap-4 py-5 text-left text-base font-medium text-[#F5F2EB] transition-colors hover:text-[#D8C39E]"
                    >
                      <span>{faq.q}</span>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 text-[#D8C39E]">
                        {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`${faqId}-a-${idx}`}
                    role="region"
                    aria-labelledby={`${faqId}-q-${idx}`}
                    hidden={!isOpen}
                    className="pb-5 pr-10 text-sm leading-relaxed text-[#A19E95]"
                  >
                    {faq.a}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Closing Luxury Conversion Prompt */}
          <div className="mt-16 rounded-[2rem] border border-[#D8C39E]/25 bg-[#111115] p-8 text-center sm:p-12">
            <p className="home1-mono text-xs uppercase tracking-[0.2em] text-[#D8C39E]">
              Slot Event Terbatas Setiap Bulan
            </p>
            <h3 className="home1-serif mt-3 text-3xl text-[#F5F2EB] sm:text-5xl">
              Mari ciptakan momen yang <span className="italic text-[#D8C39E]">permanen</span>.
            </h3>
            <p className="mx-auto mt-3 max-w-lg text-sm text-[#A19E95]">
              Kunci harga promo dan amankan jadwal event Anda di Jombang &amp; Mojokerto sekarang juga.
            </p>
            <div className="mt-7">
              <Magnetic>
                <HomeBookingTrigger className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-[#F5F2EB] px-8 py-3.5 text-sm font-semibold text-[#09090B] transition-colors hover:bg-[#D8C39E]">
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
