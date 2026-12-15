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
    <section id="pricing" className="home2-section-defer bg-[#F6F2EA] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8E244D]">
            Menu Paket Studio · Pricelist v2.0
          </p>
          <h2 className="home2-serif mt-3 text-4xl text-[#1C1917] sm:text-6xl">
            Harga Transparan. <span className="italic text-[#8E244D]">True Unlimited.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#635C54] sm:text-base">
            Pilih layanan utama Anda, lalu centang add-on di bawah untuk langsung melihat estimasi paket.
          </p>

          {/* Animated Tab Toggle */}
          <div
            role="tablist"
            aria-label="Pilih kategori paket"
            className="mt-8 inline-flex rounded-full border border-[#E2D9C8] bg-[#FDFBF7] p-1 shadow-sm"
          >
            {(
              [
                ['photobooth', 'Photobooth', Camera],
                ['videobooth', 'Video Booth 360°', Aperture],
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
                  className={`relative inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                    active ? 'text-[#FDFBF7]' : 'text-[#635C54] hover:text-[#1C1917]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="home2-pricing-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#1C1917]"
                    />
                  )}
                  <Icon size={15} className="relative z-10" />
                  <span className="relative z-10">{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Two-Column Boutique Cards: Silver (Paper) vs Gold (Deep Espresso Contrast Anchor) */}
        <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-2">
          {tiers.map((tier) => {
            const isGold = tier.isPopular;
            const estimatedTotal = tier.priceNum + addOnTotal;
            return (
              <div
                key={tier.id}
                className={`relative flex flex-col rounded-[2rem] border p-7 sm:p-9 transition-transform duration-300 ${
                  isGold
                    ? 'border-[#1B1715] bg-[#1B1715] text-[#F6F2EA] shadow-[0_28px_60px_-20px_rgba(27,23,21,0.45)]'
                    : 'border-[#E2D9C8] bg-[#FDFBF7] text-[#1C1917] shadow-sm'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-xs font-semibold uppercase tracking-[0.18em] ${
                      isGold ? 'text-[#D8C39E]' : 'text-[#635C54]'
                    }`}
                  >
                    {tier.name} · {tier.duration}
                  </span>
                  {isGold && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#8E244D] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#FDFBF7]">
                      <Star size={11} fill="currentColor" /> Best Seller
                    </span>
                  )}
                </div>

                <div className="mt-5">
                  {tier.originalPrice && (
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-sm line-through ${
                          isGold ? 'text-[#A69E92]' : 'text-[#635C54]'
                        }`}
                      >
                        {tier.originalPrice}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase ${
                          isGold
                            ? 'bg-[#D8C39E]/20 text-[#D8C39E]'
                            : 'bg-[#8E244D]/12 text-[#8E244D]'
                        }`}
                      >
                        {tier.savings}
                      </span>
                    </div>
                  )}
                  <p className="home2-serif mt-1 text-5xl">{tier.price}</p>
                  {addOnTotal > 0 && (
                    <p
                      className={`mt-1.5 text-xs font-semibold ${
                        isGold ? 'text-[#D8C39E]' : 'text-[#8E244D]'
                      }`}
                    >
                      Estimasi + Add-On: {formatRupiah(estimatedTotal)}
                    </p>
                  )}
                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      isGold ? 'text-[#C9C1B4]' : 'text-[#635C54]'
                    }`}
                  >
                    {tier.description}
                  </p>
                </div>

                <div className={`my-6 h-px ${isGold ? 'bg-white/12' : 'bg-[#E2D9C8]'}`} />

                <ul className="flex-1 space-y-3">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm">
                      <Check
                        size={15}
                        className={`mt-0.5 shrink-0 ${
                          isGold ? 'text-[#D8C39E]' : 'text-[#8E244D]'
                        }`}
                      />
                      <span className={isGold ? 'text-[#EFE9DC]' : 'text-[#1C1917]'}>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <Magnetic strength={0.16} className="w-full">
                    <a
                      href={buildTierWa(tier)}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="BOOK"
                      className={`flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-colors ${
                        isGold
                          ? 'bg-[#FDFBF7] text-[#1C1917] hover:bg-[#D8C39E]'
                          : 'bg-[#1C1917] text-[#FDFBF7] hover:bg-[#8E244D]'
                      }`}
                    >
                      {tier.cta}
                      <ArrowRight size={15} />
                    </a>
                  </Magnetic>
                  <p
                    className={`mt-4 text-center text-[11px] ${
                      isGold ? 'text-[#C9C1B4]' : 'text-[#635C54]'
                    }`}
                  >
                    Promo berakhir{' '}
                    <strong className={isGold ? 'text-[#D8C39E]' : 'text-[#8E244D]'}>
                      <PromoDate />
                    </strong>{' '}
                    · Kunci harga sekarang
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive Add-On Checklist */}
        <div className="mx-auto mt-12 max-w-4xl rounded-3xl border border-[#E2D9C8] bg-[#FDFBF7] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8E244D]">
                Add-On Favorit Customer · Centang untuk hitung estimasi
              </p>
              <h3 className="home2-serif mt-1 text-3xl text-[#1C1917]">
                Lengkapi Souvenir Acara Anda
              </h3>
            </div>
            {selectedAddOns.length > 0 && (
              <button
                type="button"
                onClick={() => setSelectedAddOns([])}
                className="self-start text-xs font-semibold text-[#8E244D] underline sm:self-auto"
              >
                Hapus pilihan ({selectedAddOns.length})
              </button>
            )}
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-3">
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
                      ? 'border-[#8E244D] bg-[#8E244D]/[0.06]'
                      : 'border-[#E2D9C8] bg-[#F6F2EA]/70 hover:border-[#8E244D]/50'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-[#1C1917]">{addon.title}</span>
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                          selected
                            ? 'border-[#8E244D] bg-[#8E244D] text-[#FDFBF7]'
                            : 'border-[#C9B79C] text-[#635C54]'
                        }`}
                      >
                        {selected ? <Check size={13} /> : <Plus size={13} />}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-bold text-[#8E244D]">{addon.priceLabel}</p>
                    <p className="mt-2 text-xs leading-relaxed text-[#635C54]">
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
          <div className="mx-auto mt-6 max-w-4xl rounded-3xl border border-[#E2D9C8] bg-[#EFE9DC] p-6 sm:p-7">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#1C1917]">
              <ShieldCheck size={16} className="text-[#8E244D]" />
              <span>Sistem Foto &amp; Ketentuan 100% True Unlimited</span>
            </div>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div className="space-y-2.5">
                {UNLIMITED_TERMS.sessionRules.map((rule) => (
                  <p key={rule.title} className="text-xs leading-relaxed text-[#635C54]">
                    <strong className="text-[#1C1917]">{rule.title}:</strong> {rule.detail}
                  </p>
                ))}
              </div>
              <div className="space-y-2.5">
                {UNLIMITED_TERMS.outputRules.map((rule) => (
                  <p key={rule.title} className="text-xs leading-relaxed text-[#635C54]">
                    <strong className="text-[#1C1917]">{rule.title}:</strong> {rule.detail}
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
            className="inline-flex items-center gap-2 text-sm font-medium text-[#635C54] underline decoration-[#8E244D]/50 underline-offset-4 hover:text-[#1C1917]"
          >
            Butuh Paket Custom? Hubungi admin di {PHONE_DISPLAY}
          </a>
        </div>
      </div>
    </section>
  );
}
