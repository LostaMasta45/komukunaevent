'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Aperture, ArrowRight, Camera, Check, Plus, ShieldCheck, Star } from 'lucide-react';
import PromoDate from '@/components/komukuna-event/PromoDate';
import Magnetic from '@/components/home-shared/motion/Magnetic';
import {
  PHONE_DISPLAY,
  PHOTOBOOTH_TIERS,
  PRICING_ADDONS,
  UNLIMITED_TERMS,
  VIDEOBOOTH_TIERS,
  buildWhatsAppUrl,
  formatRupiah,
  type PricingTierData,
} from '@/lib/homepage-data';

export default function Home2Pricing() {
  const [activeTab, setActiveTab] = useState<'photobooth' | 'videobooth'>('photobooth');
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);

  const tiers = activeTab === 'photobooth' ? PHOTOBOOTH_TIERS : VIDEOBOOTH_TIERS;

  const toggleAddOn = (id: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const addOnTotal = PRICING_ADDONS.filter((a) => selectedAddOns.includes(a.id)).reduce(
    (sum, item) => sum + (item.priceNum ?? 0),
    0,
  );
  const chosenAddOnLabels = PRICING_ADDONS.filter((a) => selectedAddOns.includes(a.id)).map(
    (a) => `${a.title} (${a.priceLabel})`,
  );

  const buildTierWa = (tier: PricingTierData) => {
    const serviceName = activeTab === 'photobooth' ? 'Photobooth' : 'Video 360';
    const addOnText = chosenAddOnLabels.length
      ? `\nAdd-on dipilih: ${chosenAddOnLabels.join(', ')}`
      : '';
    return buildWhatsAppUrl(
      `Halo Komukuna, saya mau booking paket *${tier.name} ${serviceName}* (${tier.price}).${addOnText}`,
    );
  };

  return (
    <section id="pricing" className="home2-section-defer bg-[#FAF9FC] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B83267]">
            Pricelist Spesial
          </p>
          <h2 className="mt-2.5 text-[clamp(1.75rem,4.8vw,3.15rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[#14121A] text-balance">
            Harga Transparan. <span className="text-[#5D2E8E]">True Unlimited.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#5B5568] sm:text-base">
            Pilih layanan utama Anda, lalu centang add-on di bawah untuk langsung melihat estimasi paket.
          </p>

          {/* Responsive Segmented Toggle */}
          <div
            role="tablist"
            aria-label="Pilih kategori paket"
            className="mx-auto mt-7 grid w-full max-w-sm grid-cols-2 rounded-full border border-[#E5DFEE] bg-white p-1 shadow-sm sm:inline-flex sm:w-auto sm:max-w-none"
          >
            {(
              [
                ['photobooth', 'Photobooth', Camera],
                ['videobooth', 'Video 360°', Aperture],
              ] as const
            ).map(([key, label, Icon]) => {
              const active = activeTab === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(key)}
                  className={`relative inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:px-6 sm:text-sm ${
                    active ? 'text-white' : 'text-[#5B5568] hover:text-[#14121A]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="home2-pricing-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className={`absolute inset-0 rounded-full ${
                        key === 'photobooth' ? 'bg-[#E85C90]' : 'bg-[#5D2E8E]'
                      }`}
                    />
                  )}
                  <Icon size={15} className="relative z-10 shrink-0" />
                  <span className="relative z-10 truncate">{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Two-Column Cards: Silver (Clean White) vs Gold (Komukuna Obsidian Contrast Anchor) */}
        <div className="mx-auto mt-10 grid max-w-4xl gap-6 md:grid-cols-2">
          {tiers.map((tier) => {
            const isGold = tier.isPopular;
            const estimatedTotal = tier.priceNum + addOnTotal;
            return (
              <div
                key={tier.id}
                className={`relative flex flex-col rounded-3xl border p-6 sm:p-8 ${
                  isGold
                    ? 'border-[#E85C90]/50 bg-[#0F0F0F] text-white shadow-[0_24px_56px_-18px_rgba(93,46,142,0.45)]'
                    : 'border-[#E5DFEE] bg-white text-[#14121A] shadow-sm'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`text-xs font-bold uppercase tracking-[0.14em] ${
                      isGold ? 'text-[#F596BA]' : 'text-[#5B5568]'
                    }`}
                  >
                    {tier.name} · {tier.duration}
                  </span>
                  {isGold && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#E85C90] to-[#5D2E8E] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white">
                      <Star size={11} fill="currentColor" /> Best Seller
                    </span>
                  )}
                </div>

                <div className="mt-5">
                  {tier.originalPrice && (
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`text-sm line-through tabular-nums ${
                          isGold ? 'text-[#A7A3B2]' : 'text-[#5B5568]'
                        }`}
                      >
                        {tier.originalPrice}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                          isGold
                            ? 'bg-[#E85C90]/20 text-[#F596BA]'
                            : 'bg-[#E85C90]/12 text-[#B83267]'
                        }`}
                      >
                        {tier.savings}
                      </span>
                    </div>
                  )}
                  <p className="mt-1 text-3xl font-extrabold tracking-tight tabular-nums sm:text-4xl">
                    {tier.price}
                  </p>
                  {addOnTotal > 0 && (
                    <p
                      className={`mt-1.5 text-xs font-semibold tabular-nums ${
                        isGold ? 'text-[#F596BA]' : 'text-[#5D2E8E]'
                      }`}
                    >
                      Estimasi + Add-On: {formatRupiah(estimatedTotal)}
                    </p>
                  )}
                  <p
                    className={`mt-2.5 text-sm leading-relaxed ${
                      isGold ? 'text-[#A7A3B2]' : 'text-[#5B5568]'
                    }`}
                  >
                    {tier.description}
                  </p>
                </div>

                <div className={`my-5 h-px ${isGold ? 'bg-white/12' : 'bg-[#E5DFEE]'}`} />

                <ul className="flex-1 space-y-2.5">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm">
                      <Check
                        size={15}
                        className={`mt-0.5 shrink-0 ${
                          isGold ? 'text-[#E85C90]' : 'text-[#5D2E8E]'
                        }`}
                      />
                      <span className={`leading-snug ${isGold ? 'text-[#ECE9F2]' : 'text-[#14121A]'}`}>
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7">
                  <Magnetic strength={0.16} className="w-full">
                    <a
                      href={buildTierWa(tier)}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="BOOK"
                      className={`flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-colors ${
                        isGold
                          ? 'bg-[#E85C90] text-white hover:bg-[#d64a7e]'
                          : 'bg-[#5D2E8E] text-white hover:bg-[#E85C90]'
                      }`}
                    >
                      {tier.cta}
                      <ArrowRight size={15} />
                    </a>
                  </Magnetic>
                  <p
                    className={`mt-3.5 text-center text-xs ${
                      isGold ? 'text-[#A7A3B2]' : 'text-[#5B5568]'
                    }`}
                  >
                    Promo berakhir{' '}
                    <strong className={isGold ? 'text-[#F596BA]' : 'text-[#B83267]'}>
                      <PromoDate />
                    </strong>
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive Add-On Checklist */}
        <div className="mx-auto mt-10 max-w-4xl rounded-3xl border border-[#E5DFEE] bg-white p-5 sm:p-7">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B83267]">
                Add-On Favorit Customer
              </p>
              <h3 className="mt-1 text-xl font-bold text-[#14121A] sm:text-2xl">
                Centang untuk Hitung Estimasi Paket
              </h3>
            </div>
            {selectedAddOns.length > 0 && (
              <button
                type="button"
                onClick={() => setSelectedAddOns([])}
                className="self-start text-xs font-semibold text-[#B83267] underline sm:self-auto"
              >
                Hapus pilihan ({selectedAddOns.length})
              </button>
            )}
          </div>

          <div className="mt-5 grid gap-3.5 md:grid-cols-3">
            {PRICING_ADDONS.map((addon) => {
              const selected = selectedAddOns.includes(addon.id);
              return (
                <button
                  key={addon.id}
                  type="button"
                  onClick={() => toggleAddOn(addon.id)}
                  aria-pressed={selected}
                  className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition-colors ${
                    selected
                      ? 'border-[#E85C90] bg-[#E85C90]/[0.07]'
                      : 'border-[#E5DFEE] bg-[#FAF9FC] hover:border-[#E85C90]/50'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-[#14121A]">{addon.title}</span>
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                          selected
                            ? 'border-[#E85C90] bg-[#E85C90] text-white'
                            : 'border-[#CFC6DE] text-[#5B5568]'
                        }`}
                      >
                        {selected ? <Check size={13} /> : <Plus size={13} />}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-bold text-[#B83267] tabular-nums">
                      {addon.priceLabel}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#5B5568]">
                      {addon.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Unlimited Terms */}
        {activeTab === 'photobooth' && (
          <div className="mx-auto mt-6 max-w-4xl rounded-3xl border border-[#E5DFEE] bg-[#F3EFF7] p-5 sm:p-7">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#14121A]">
              <ShieldCheck size={16} className="shrink-0 text-[#E85C90]" />
              <span>Sistem Foto &amp; Ketentuan 100% True Unlimited</span>
            </div>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div className="space-y-2.5">
                {UNLIMITED_TERMS.sessionRules.map((rule) => (
                  <p key={rule.title} className="text-xs leading-relaxed text-[#5B5568]">
                    <strong className="text-[#14121A]">{rule.title}:</strong> {rule.detail}
                  </p>
                ))}
              </div>
              <div className="space-y-2.5">
                {UNLIMITED_TERMS.outputRules.map((rule) => (
                  <p key={rule.title} className="text-xs leading-relaxed text-[#5B5568]">
                    <strong className="text-[#14121A]">{rule.title}:</strong> {rule.detail}
                  </p>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="mt-8 text-center">
          <a
            href={buildWhatsAppUrl('Halo Komukuna, saya mau konsultasi paket custom.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#5D2E8E] underline decoration-[#E85C90]/60 underline-offset-4 hover:text-[#B83267]"
          >
            Butuh Paket Custom? Hubungi admin di {PHONE_DISPLAY}
          </a>
        </div>
      </div>
    </section>
  );
}
