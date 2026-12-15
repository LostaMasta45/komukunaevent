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
      <section className="home2-section-defer border-t border-[#E2D9C8] bg-[#EFE9DC] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8E244D]">
              Cara Booking Mudah
            </p>
            <h2 className="home2-serif mt-3 text-4xl text-[#1C1917] sm:text-5xl">
              4 Langkah Menuju <span className="italic text-[#8E244D]">Momen Tak Terlupakan</span>.
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BOOKING_STEPS.map((step) => (
              <div
                key={step.num}
                className="flex flex-col justify-between rounded-3xl border border-[#E2D9C8] bg-[#FDFBF7] p-6"
              >
                <span className="home2-serif text-4xl italic text-[#8E244D]">{step.num}</span>
                <div className="mt-6">
                  <h3 className="text-base font-semibold text-[#1C1917]">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#635C54]">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="home2-section-defer border-t border-[#E2D9C8] bg-[#F6F2EA] py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8E244D]">
              Pertanyaan Umum
            </p>
            <h2 className="home2-serif mt-3 text-4xl text-[#1C1917] sm:text-5xl">
              Hal Teknis Sebelum Acara
            </h2>
          </div>

          <div className="mt-10 divide-y divide-[#E2D9C8] border-y border-[#E2D9C8]">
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
                      className="flex w-full items-center justify-between gap-4 py-5 text-left text-base font-semibold text-[#1C1917] transition-colors hover:text-[#8E244D]"
                    >
                      <span>{faq.q}</span>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E2D9C8] bg-[#FDFBF7] text-[#8E244D]">
                        {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`${faqId}-a-${idx}`}
                    role="region"
                    aria-labelledby={`${faqId}-q-${idx}`}
                    hidden={!isOpen}
                    className="pb-5 pr-8 text-sm leading-relaxed text-[#635C54]"
                  >
                    {faq.a}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Warm Espresso Closing Invitation */}
          <div className="mt-16 rounded-[2rem] bg-[#1B1715] p-8 text-center text-[#F6F2EA] sm:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D8C39E]">
              Slot Tanggal Terbatas Setiap Bulan
            </p>
            <h3 className="home2-serif mt-3 text-4xl text-[#FDFBF7] sm:text-5xl">
              Siap abadikan senyum terbaik di <span className="italic text-[#D8C39E]">acara Anda</span>?
            </h3>
            <p className="mx-auto mt-3 max-w-md text-sm text-[#C9C1B4]">
              Tanyakan ketersediaan tanggal dan kunci harga promo hemat Rp 500.000 sekarang juga.
            </p>
            <div className="mt-7">
              <HomeBookingTrigger className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#FDFBF7] px-8 py-3.5 text-sm font-semibold text-[#1C1917] transition-colors hover:bg-[#D8C39E]">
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
