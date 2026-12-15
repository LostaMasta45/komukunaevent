'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { HOME1_COPY } from '@/lib/homepage-data';

export default function Home1ProcessFaq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="border-t border-white/10 bg-[#0F0F0F] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left 5 Cols — Connected 4-Step Booking Timeline */}
          <div className="min-w-0 lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F596BA]">
              {HOME1_COPY.processEyebrow}
            </p>
            <h2 className="mt-2 text-[clamp(1.5rem,4vw,2.35rem)] font-extrabold leading-[1.15] tracking-[-0.025em] text-white">
              {HOME1_COPY.processHeading}
            </h2>

            <ol className="relative mt-7 space-y-6 border-l border-white/15 pl-6">
              {HOME1_COPY.steps.map((step) => (
                <li key={step.num} className="relative">
                  <span className="absolute -left-[33px] top-0.5 flex h-6 w-6 items-center justify-center rounded-full border border-[#E85C90] bg-[#16141C] text-[10px] font-bold text-[#F596BA] tabular-nums">
                    {step.num}
                  </span>
                  <h3 className="text-base font-bold text-white">{step.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#A7A3B2]">{step.desc}</p>
                </li>
              ))}
            </ol>
          </div>

          {/* Right 7 Cols — Technical FAQ Accordion */}
          <div className="min-w-0 lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B695F5]">
              {HOME1_COPY.faqEyebrow}
            </p>
            <h2 className="mt-2 text-[clamp(1.5rem,4vw,2.35rem)] font-extrabold leading-[1.15] tracking-[-0.025em] text-white">
              {HOME1_COPY.faqHeading}
            </h2>

            <div className="mt-7 space-y-3">
              {HOME1_COPY.faqs.map((item, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <div
                    key={item.q}
                    className={`rounded-2xl border transition-colors ${
                      isOpen
                        ? 'border-[#E85C90]/45 bg-[#181520]'
                        : 'border-white/10 bg-[#14121B]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-white sm:text-base"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        size={18}
                        className={`shrink-0 text-[#F596BA] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-white/8 px-5 py-4 text-sm leading-relaxed text-[#D1CDD9]">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
