'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Aperture, ArrowUpRight, Camera, Check, Plus, ShieldCheck, Sparkles } from 'lucide-react';
import PromoDate from '@/components/komukuna-event/PromoDate';
import SpotlightCard from '@/components/home-shared/motion/SpotlightCard';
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

export default function Home1Pricing() {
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
    <section id="pricing" className="home1-section-defer bg-[#09090B] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="text-center">
          <p className="home1-mono text-xs uppercase tracking-[0.2em] text-[#D8C39E]">
            05 · Transparent Pricelist v2.0
          </p>
          <h2 className="home1-serif mt-4 text-4xl text-[#F5F2EB] sm:text-6xl">
            Investasi <span className="italic text-[#D8C39E]">Kenangan</span> Tanpa Kuota.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-[#A19E95] sm:text-base">
            Paket unlimited yang transparan dan bersahabat. Pilih layanan utama lalu tambahkan add-on bila diperlukan.
          </p>

          {/* Animated Segmented Switch */}
          <div
            role="tablist"
            aria-label="Pilih layanan pricelist"
            className="mt-8 inline-flex rounded-full border border-white/15 bg-[#111115] p-1"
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
                    active ? 'text-[#09090B]' : 'text-[#A19E95] hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="home1-pricing-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#F5F2EB]"
                    />
                  )}
                  <Icon size={15} className="relative z-10" />
                  <span className="relative z-10">{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tier Cards */}
        <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-2">
          {tiers.map((tier) => {
            const estimatedTotal = tier.priceNum + addOnTotal;
            const innerCard = (
              <SpotlightCard
                spotlightColor={
                  tier.isPopular ? 'rgba(232, 92, 144, 0.16)' : 'rgba(216, 195, 158, 0.12)'
                }
                className={`flex h-full flex-col rounded-[1.85rem] p-7 sm:p-9 ${
                  tier.isPopular ? 'bg-[#13131A]' : 'border border-white/10 bg-[#111115]'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`home1-mono text-xs uppercase tracking-[0.2em] ${
                      tier.isPopular ? 'text-[#D8C39E]' : 'text-[#A19E95]'
                    }`}
                  >
                    {tier.name} · {tier.duration}
                  </span>
                  {tier.isPopular && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#E85C90] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white">
                      <Sparkles size={11} /> Best Seller
                    </span>
                  )}
                </div>

                <div className="mt-6">
                  {tier.originalPrice && (
                    <div className="flex items-center gap-2.5">
                      <span className="text-sm text-[#A19E95] line-through">{tier.originalPrice}</span>
                      <span className="rounded-full border border-[#E85C90]/40 bg-[#E85C90]/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#f596ba]">
                        {tier.savings}
                      </span>
                    </div>
                  )}
                  <p className="home1-serif mt-1 text-4xl font-semibold text-[#F5F2EB] sm:text-5xl">
                    {tier.price}
                  </p>
                  {addOnTotal > 0 && (
                    <p className="home1-mono mt-1.5 text-xs text-[#D8C39E]">
                      Estimasi + Add-On: {formatRupiah(estimatedTotal)}
                    </p>
                  )}
                  <p className="mt-3 text-sm leading-relaxed text-[#A19E95]">{tier.description}</p>
                </div>

                <div className="my-6 h-px bg-white/10" />

                <ul className="flex-1 space-y-3">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-[#E5E1D8]">
                      <Check
                        size={15}
                        className={`mt-0.5 shrink-0 ${
                          tier.isPopular ? 'text-[#E85C90]' : 'text-[#D8C39E]'
                        }`}
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <Magnetic className="w-full">
                    <a
                      href={buildTierWa(tier)}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="BOOK"
                      className={`flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-colors ${
                        tier.isPopular
                          ? 'bg-[#E85C90] text-white hover:bg-[#d64a7e]'
                          : 'border border-white/20 bg-white/[0.04] text-[#F5F2EB] hover:border-[#D8C39E] hover:bg-white/[0.08]'
                      }`}
                    >
                      {tier.cta}
                      <ArrowUpRight size={16} />
                    </a>
                  </Magnetic>

                  <p className="mt-4 text-center text-[11px] text-[#A19E95]">
                    Promo berakhir <span className="font-semibold text-[#D8C39E]"><PromoDate /></span> · Kunci harga sekarang
                  </p>
                </div>
              </SpotlightCard>
            );

            return tier.isPopular ? (
              <div key={tier.id} className="home1-beam-ring rounded-[1.95rem]">
                <div className="relative z-10 h-full">{innerCard}</div>
              </div>
            ) : (
              <div key={tier.id}>{innerCard}</div>
            );
          })}
        </div>

        {/* Interactive Add-On Selector */}
        <div className="mx-auto mt-14 max-w-4xl">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="home1-mono text-[11px] uppercase tracking-[0.2em] text-[#D8C39E]">
                Add-On Favorit Customer (Klik untuk hitung estimasi)
              </p>
              <h3 className="home1-serif mt-1 text-2xl text-[#F5F2EB] sm:text-3xl">
                Sentuhan Tambahan Eksklusif
              </h3>
            </div>
            {selectedAddOns.length > 0 && (
              <button
                type="button"
                onClick={() => setSelectedAddOns([])}
                className="self-start text-xs text-[#E85C90] underline sm:self-auto"
              >
                Reset add-on ({selectedAddOns.length})
              </button>
            )}
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {PRICING_ADDONS.map((addon) => {
              const selected = selectedAddOns.includes(addon.id);
              return (
                <button
                  key={addon.id}
                  type="button"
                  onClick={() => toggleAddOn(addon.id)}
                  aria-pressed={selected}
                  className={`flex flex-col justify-between rounded-2xl border p-5 text-left transition-colors duration-200 ${
                    selected
                      ? 'border-[#E85C90] bg-[#E85C90]/10'
                      : 'border-white/10 bg-[#111115] hover:border-[#D8C39E]/40'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-[#F5F2EB]">{addon.title}</span>
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                          selected
                            ? 'border-[#E85C90] bg-[#E85C90] text-white'
                            : 'border-white/20 text-[#A19E95]'
                        }`}
                      >
                        {selected ? <Check size={13} /> : <Plus size={13} />}
                      </span>
                    </div>
                    <p className="home1-mono mt-1.5 text-sm font-semibold text-[#D8C39E]">
                      {addon.priceLabel}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#A19E95]">{addon.description}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Unlimited Guarantee & Terms */}
        {activeTab === 'photobooth' && (
          <div className="mx-auto mt-10 max-w-4xl rounded-3xl border border-white/10 bg-[#111115] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div className="flex items-center gap-2.5">
                <ShieldCheck size={18} className="text-[#D8C39E]" />
                <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-[#F5F2EB]">
                  Sistem Foto &amp; Garansi 100% True Unlimited
                </h3>
              </div>
              <span className="home1-mono text-[11px] text-[#A19E95]">
                TANPA BIAYA TERSEMBUNYI
              </span>
            </div>
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              <div className="space-y-3">
                {UNLIMITED_TERMS.sessionRules.map((rule) => (
                  <p key={rule.title} className="text-xs leading-relaxed text-[#C9C5BC]">
                    <strong className="text-[#F5F2EB]">{rule.title}:</strong> {rule.detail}
                  </p>
                ))}
              </div>
              <div className="space-y-3">
                {UNLIMITED_TERMS.outputRules.map((rule) => (
                  <p key={rule.title} className="text-xs leading-relaxed text-[#C9C5BC]">
                    <strong className="text-[#F5F2EB]">{rule.title}:</strong> {rule.detail}
                  </p>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="mt-10 text-center">
          <a
            href={buildWhatsAppUrl('Halo Komukuna, saya ingin konsultasi paket custom untuk event saya.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-xs text-[#D6D3CB] transition-colors hover:border-[#D8C39E] hover:text-white"
          >
            Butuh Paket Custom / Corporate Activation? Hubungi {PHONE_DISPLAY}
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
