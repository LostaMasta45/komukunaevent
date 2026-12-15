'use client';

import { useState } from 'react';
import { ArrowUpRight, Check, ChevronDown, Sparkles } from 'lucide-react';
import HomeBookingTrigger from '@/components/home-shared/HomeBookingTrigger';
import {
  formatRupiah,
  HOME1_COPY,
  PHOTOBOOTH_TIERS,
  PRICING_ADDONS,
  UNLIMITED_TERMS,
  VIDEOBOOTH_TIERS,
  type PricingTierData,
} from '@/lib/homepage-data';

export default function Home1Pricing() {
  const [service, setService] = useState<'photobooth' | 'videobooth'>('photobooth');
  const [includeFrame, setIncludeFrame] = useState(false);
  const [termsOpen, setTermsOpen] = useState(false);

  const tiers: PricingTierData[] = service === 'photobooth' ? PHOTOBOOTH_TIERS : VIDEOBOOTH_TIERS;
  const frameExtra = service === 'photobooth' && includeFrame ? 200000 : 0;

  return (
    <section id="harga" className="border-t border-white/10 bg-[#131119] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F596BA]">
              {HOME1_COPY.pricingEyebrow}
            </p>
            <h2 className="mt-2 text-[clamp(1.65rem,4.5vw,2.85rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-white">
              {HOME1_COPY.pricingHeading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A7A3B2] sm:text-base">
              {HOME1_COPY.pricingSub}
            </p>
          </div>

          {/* Mobile Full-Width 2-Col Switcher */}
          <div className="grid w-full grid-cols-2 rounded-2xl border border-white/12 bg-[#1B1824] p-1 sm:inline-grid sm:w-auto sm:rounded-full">
            <button
              type="button"
              onClick={() => setService('photobooth')}
              className={`min-h-11 rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:rounded-full sm:px-6 sm:text-sm ${
                service === 'photobooth'
                  ? 'bg-[#E85C90] text-white shadow-md'
                  : 'text-[#A7A3B2] hover:text-white'
              }`}
            >
              Photobooth DSLR
            </button>
            <button
              type="button"
              onClick={() => setService('videobooth')}
              className={`min-h-11 rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:rounded-full sm:px-6 sm:text-sm ${
                service === 'videobooth'
                  ? 'bg-[#5D2E8E] text-white shadow-md'
                  : 'text-[#A7A3B2] hover:text-white'
              }`}
            >
              Videobooth 360°
            </button>
          </div>
        </div>

        {/* Interactive Frame Add-on Toggle for Photobooth */}
        {service === 'photobooth' && (
          <div className="mt-6 flex flex-col items-start justify-between gap-3 rounded-2xl border border-white/10 bg-[#181520] p-4 sm:flex-row sm:items-center">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-white">
                Tambahkan Premium Photo Frame (+ Rp 200.000)
              </p>
              <p className="mt-0.5 text-xs text-[#A7A3B2]">
                Bingkai pajangan eksklusif agar foto tamu langsung siap ditaruh di meja rumah.
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={includeFrame}
              onClick={() => setIncludeFrame((v) => !v)}
              className={`inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full border px-4 text-xs font-semibold transition-colors ${
                includeFrame
                  ? 'border-[#E85C90] bg-[#E85C90]/20 text-white'
                  : 'border-white/15 bg-white/[0.03] text-[#D1CDD9] hover:border-white/30'
              }`}
            >
              <span
                className={`h-2.5 w-2.5 rounded-full ${includeFrame ? 'bg-[#E85C90]' : 'bg-white/30'}`}
              />
              {includeFrame ? 'Frame Ditambahkan' : 'Simulasikan +Frame'}
            </button>
          </div>
        )}

        {/* Pricing Cards */}
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {tiers.map((tier) => {
            const totalPrice = tier.priceNum + frameExtra;
            return (
              <div
                key={tier.id}
                className={`flex flex-col justify-between rounded-3xl border p-6 sm:p-8 ${
                  tier.isPopular
                    ? 'border-[#E85C90]/60 bg-gradient-to-b from-[#1E1629] to-[#15131C] shadow-[0_18px_50px_rgba(93,46,142,0.2)]'
                    : 'border-white/10 bg-[#16141C]'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#B695F5]">
                      Paket {tier.name} · {tier.duration}
                    </span>
                    {tier.isPopular && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#E85C90] px-3 py-1 text-[11px] font-bold text-white">
                        <Sparkles size={12} />
                        Paling Banyak Dipilih
                      </span>
                    )}
                  </div>

                  <div className="mt-4 flex flex-wrap items-baseline gap-2.5">
                    <p className="text-3xl font-extrabold tracking-tight text-white tabular-nums sm:text-4xl">
                      {formatRupiah(totalPrice)}
                    </p>
                    {tier.originalPrice && (
                      <span className="text-sm text-[#A7A3B2] line-through tabular-nums">
                        {tier.originalPrice}
                      </span>
                    )}
                  </div>

                  {tier.savings && (
                    <p className="mt-1.5 text-xs font-semibold text-[#F596BA]">
                      {tier.savings}
                      {frameExtra > 0 ? ' · Termasuk Premium Frame' : ''}
                    </p>
                  )}

                  <p className="mt-3 text-sm leading-relaxed text-[#D1CDD9]">{tier.description}</p>

                  <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-white/90">
                        <Check size={16} className="mt-0.5 shrink-0 text-[#E85C90]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {tier.suitableFor.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-[#A7A3B2]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7">
                  <HomeBookingTrigger
                    initialService={service === 'photobooth' ? 'Photobooth' : '360 Videobooth'}
                    initialPackage={`${tier.name}${frameExtra > 0 ? ' + Premium Frame' : ''}`}
                    className={`inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-colors ${
                      tier.isPopular
                        ? 'bg-[#E85C90] text-white hover:bg-[#d64a7e]'
                        : 'border border-white/20 bg-white/[0.05] text-white hover:border-[#F596BA] hover:bg-white/[0.1]'
                    }`}
                  >
                    {tier.cta}
                    <ArrowUpRight size={16} />
                  </HomeBookingTrigger>
                </div>
              </div>
            );
          })}
        </div>

        {/* Add-ons Strip */}
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {PRICING_ADDONS.map((addon) => (
            <div
              key={addon.id}
              className="rounded-2xl border border-white/10 bg-[#16141C] p-5"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-sm font-bold text-white">{addon.title}</h3>
                <span className="shrink-0 text-xs font-bold text-[#F596BA] tabular-nums">
                  {addon.priceLabel}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#A7A3B2]">{addon.description}</p>
            </div>
          ))}
        </div>

        {/* Unlimited Terms Accordion */}
        <div className="mt-6 rounded-2xl border border-white/10 bg-[#16141C]">
          <button
            type="button"
            onClick={() => setTermsOpen((v) => !v)}
            aria-expanded={termsOpen}
            className="flex min-h-12 w-full items-center justify-between gap-3 px-5 py-3.5 text-left text-sm font-semibold text-white"
          >
            <span>Lihat aturan sesi Unlimited &amp; sistem cetak</span>
            <ChevronDown
              size={18}
              className={`shrink-0 text-[#F596BA] transition-transform duration-200 ${
                termsOpen ? 'rotate-180' : ''
              }`}
            />
          </button>
          {termsOpen && (
            <div className="grid gap-4 border-t border-white/10 p-5 sm:grid-cols-2">
              {[...UNLIMITED_TERMS.sessionRules, ...UNLIMITED_TERMS.outputRules].map((rule) => (
                <div key={rule.title}>
                  <p className="text-xs font-bold text-[#F596BA]">{rule.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#D1CDD9]">{rule.detail}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
