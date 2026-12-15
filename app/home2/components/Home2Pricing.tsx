'use client';

import { useState } from 'react';
import { ArrowRight, Check, ChevronDown, Sparkles } from 'lucide-react';
import HomeBookingTrigger from '@/components/home-shared/HomeBookingTrigger';
import {
  formatRupiah,
  HOME2_COPY,
  PHOTOBOOTH_TIERS,
  PRICING_ADDONS,
  UNLIMITED_TERMS,
  VIDEOBOOTH_TIERS,
  type PricingTierData,
} from '@/lib/homepage-data';

export default function Home2Pricing() {
  const [service, setService] = useState<'photobooth' | 'videobooth'>('photobooth');
  const [withFrame, setWithFrame] = useState(false);
  const [termsOpen, setTermsOpen] = useState(false);

  const tiers: PricingTierData[] = service === 'photobooth' ? PHOTOBOOTH_TIERS : VIDEOBOOTH_TIERS;
  const extra = service === 'photobooth' && withFrame ? 200000 : 0;

  return (
    <section id="harga" className="border-t border-[#E5DFEE] bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B83267]">
            {HOME2_COPY.pricingEyebrow}
          </p>
          <h2 className="mt-2 text-[clamp(1.65rem,4.4vw,2.75rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#14121A]">
            {HOME2_COPY.pricingHeading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5B5568] sm:text-base">
            {HOME2_COPY.pricingSub}
          </p>

          {/* Centered Switcher — Full Width on Mobile */}
          <div className="mx-auto mt-6 grid w-full max-w-md grid-cols-2 rounded-2xl border border-[#E5DFEE] bg-[#F3EFF7] p-1 sm:rounded-full">
            <button
              type="button"
              onClick={() => setService('photobooth')}
              className={`min-h-11 rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:rounded-full sm:text-sm ${
                service === 'photobooth'
                  ? 'bg-[#E85C90] text-white shadow-sm'
                  : 'text-[#5B5568] hover:text-[#14121A]'
              }`}
            >
              Photobooth Unlimited
            </button>
            <button
              type="button"
              onClick={() => setService('videobooth')}
              className={`min-h-11 rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:rounded-full sm:text-sm ${
                service === 'videobooth'
                  ? 'bg-[#5D2E8E] text-white shadow-sm'
                  : 'text-[#5B5568] hover:text-[#14121A]'
              }`}
            >
              Videobooth 360°
            </button>
          </div>
        </div>

        {service === 'photobooth' && (
          <div className="mx-auto mt-6 flex max-w-3xl flex-col items-start justify-between gap-3 rounded-2xl border border-[#E5DFEE] bg-[#FAF9FC] p-4 sm:flex-row sm:items-center">
            <div className="min-w-0">
              <p className="text-sm font-bold text-[#14121A]">
                Opsi Tambahan: Premium Photo Frame (+ Rp 200.000)
              </p>
              <p className="mt-0.5 text-xs text-[#5B5568]">
                Cocok untuk resepsi atau corporate agar cetakan foto langsung siap dipajang.
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={withFrame}
              onClick={() => setWithFrame((v) => !v)}
              className={`inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full border px-4 text-xs font-semibold transition-colors ${
                withFrame
                  ? 'border-[#E85C90] bg-[#E85C90] text-white'
                  : 'border-[#D8CFE6] bg-white text-[#5D2E8E] hover:border-[#5D2E8E]'
              }`}
            >
              {withFrame ? 'Premium Frame Aktif' : 'Hitung dengan Frame'}
            </button>
          </div>
        )}

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {tiers.map((tier) => (
            <div
              key={tier.id}
              className={`flex flex-col justify-between rounded-3xl border p-6 sm:p-8 ${
                tier.isPopular
                  ? 'border-[#E85C90] bg-[#FFFBFD] shadow-[0_14px_40px_rgba(232,92,144,0.12)]'
                  : 'border-[#E5DFEE] bg-[#FAF9FC]'
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#5D2E8E]">
                    {tier.name} · {tier.duration}
                  </span>
                  {tier.isPopular && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#E85C90] px-3 py-1 text-[11px] font-bold text-white">
                      <Sparkles size={12} />
                      Rekomendasi
                    </span>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap items-baseline gap-2.5">
                  <p className="text-3xl font-extrabold tracking-tight text-[#14121A] tabular-nums sm:text-4xl">
                    {formatRupiah(tier.priceNum + extra)}
                  </p>
                  {tier.originalPrice && (
                    <span className="text-sm text-[#5B5568] line-through tabular-nums">
                      {tier.originalPrice}
                    </span>
                  )}
                </div>

                {tier.savings && (
                  <p className="mt-1.5 text-xs font-bold text-[#B83267]">
                    {tier.savings}
                    {extra > 0 ? ' · Sudah termasuk Premium Frame' : ''}
                  </p>
                )}

                <p className="mt-3 text-sm leading-relaxed text-[#5B5568]">{tier.description}</p>

                <ul className="mt-6 space-y-2.5 border-t border-[#E5DFEE] pt-5">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-[#14121A]">
                      <Check size={16} className="mt-0.5 shrink-0 text-[#5D2E8E]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {tier.suitableFor.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#E5DFEE] bg-white px-2.5 py-1 text-[11px] font-medium text-[#5B5568]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7">
                <HomeBookingTrigger
                  initialService={service === 'photobooth' ? 'Photobooth' : '360 Videobooth'}
                  initialPackage={`${tier.name}${extra > 0 ? ' + Premium Frame' : ''}`}
                  className={`inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-colors ${
                    tier.isPopular
                      ? 'bg-[#E85C90] text-white hover:bg-[#5D2E8E]'
                      : 'bg-[#14121A] text-white hover:bg-[#5D2E8E]'
                  }`}
                >
                  {tier.cta}
                  <ArrowRight size={16} />
                </HomeBookingTrigger>
              </div>
            </div>
          ))}
        </div>

        {/* Add-ons */}
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {PRICING_ADDONS.map((addon) => (
            <div
              key={addon.id}
              className="rounded-2xl border border-[#E5DFEE] bg-[#FAF9FC] p-5"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-sm font-bold text-[#14121A]">{addon.title}</h3>
                <span className="shrink-0 text-xs font-bold text-[#B83267] tabular-nums">
                  {addon.priceLabel}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#5B5568]">{addon.description}</p>
            </div>
          ))}
        </div>

        {/* Unlimited Terms Drawer */}
        <div className="mt-6 rounded-2xl border border-[#E5DFEE] bg-[#FAF9FC]">
          <button
            type="button"
            onClick={() => setTermsOpen((v) => !v)}
            aria-expanded={termsOpen}
            className="flex min-h-12 w-full items-center justify-between gap-3 px-5 py-3.5 text-left text-sm font-semibold text-[#14121A]"
          >
            <span>Ketentuan sesi Unlimited &amp; pembagian cetak</span>
            <ChevronDown
              size={18}
              className={`shrink-0 text-[#5D2E8E] transition-transform duration-200 ${
                termsOpen ? 'rotate-180' : ''
              }`}
            />
          </button>
          {termsOpen && (
            <div className="grid gap-4 border-t border-[#E5DFEE] p-5 sm:grid-cols-2">
              {[...UNLIMITED_TERMS.sessionRules, ...UNLIMITED_TERMS.outputRules].map((rule) => (
                <div key={rule.title}>
                  <p className="text-xs font-bold text-[#5D2E8E]">{rule.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#5B5568]">{rule.detail}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
