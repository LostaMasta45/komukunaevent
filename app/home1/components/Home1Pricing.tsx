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
    <section id="pricing" className="home1-section-defer bg-[#0F0F0F] py-16 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F596BA]">
            05 · Pricelist Spesial
          </p>
          <h2 className="mt-3 text-[clamp(1.75rem,4.8vw,3.25rem)] font-bold leading-[1.12] tracking-[-0.025em] text-white text-balance">
            Investasi <span className="text-[#E85C90]">Kenangan</span> Tanpa Kuota.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#A7A3B2] sm:text-base">
            Paket unlimited transparan dan bersahabat. Pilih layanan utama lalu tambahkan add-on bila diperlukan.
          </p>

          {/* Responsive Segmented Switch — Never overflows on 320-375px phones */}
          <div
            role="tablist"
            aria-label="Pilih layanan pricelist"
            className="mx-auto mt-7 grid w-full max-w-sm grid-cols-2 rounded-full border border-white/15 bg-[#16161C] p-1 sm:inline-flex sm:w-auto sm:max-w-none"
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
                    active ? 'text-white' : 'text-[#A7A3B2] hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="home1-pricing-pill"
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

        {/* Tier Cards */}
        <div className="mx-auto mt-10 grid max-w-4xl gap-6 md:grid-cols-2">
          {tiers.map((tier) => {
            const estimatedTotal = tier.priceNum + addOnTotal;
            const innerCard = (
              <SpotlightCard
                spotlightColor={
                  tier.isPopular ? 'rgba(232, 92, 144, 0.16)' : 'rgba(93, 46, 142, 0.16)'
                }
                className={`flex h-full flex-col rounded-[1.75rem] p-6 sm:p-8 ${
                  tier.isPopular ? 'bg-[#181622]' : 'border border-white/10 bg-[#16161C]'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`text-xs font-bold uppercase tracking-[0.14em] ${
                      tier.isPopular ? 'text-[#F596BA]' : 'text-[#A7A3B2]'
                    }`}
                  >
                    {tier.name} · {tier.duration}
                  </span>
                  {tier.isPopular && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#E85C90] to-[#5D2E8E] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white">
                      <Sparkles size={11} /> Best Seller
                    </span>
                  )}
                </div>

                <div className="mt-5">
                  {tier.originalPrice && (
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm text-[#A7A3B2] line-through tabular-nums">
                        {tier.originalPrice}
                      </span>
                      <span className="rounded-full border border-[#E85C90]/40 bg-[#E85C90]/15 px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#F596BA]">
                        {tier.savings}
                      </span>
                    </div>
                  )}
                  <p className="mt-1 text-3xl font-extrabold tracking-tight text-white tabular-nums sm:text-4xl">
                    {tier.price}
                  </p>
                  {addOnTotal > 0 && (
                    <p className="mt-1.5 text-xs font-semibold text-[#F596BA] tabular-nums">
                      Estimasi + Add-On: {formatRupiah(estimatedTotal)}
                    </p>
                  )}
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A7A3B2]">{tier.description}</p>
                </div>

                <div className="my-5 h-px bg-white/10" />

                <ul className="flex-1 space-y-2.5">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-[#E8E4F0]">
                      <Check
                        size={15}
                        className={`mt-0.5 shrink-0 ${
                          tier.isPopular ? 'text-[#E85C90]' : 'text-[#B695F5]'
                        }`}
                      />
                      <span className="leading-snug">{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7">
                  <Magnetic className="w-full">
                    <a
                      href={buildTierWa(tier)}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="BOOK"
                      className={`flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-colors ${
                        tier.isPopular
                          ? 'bg-[#E85C90] text-white hover:bg-[#d64a7e]'
                          : 'border border-white/20 bg-white/[0.04] text-white hover:border-[#E85C90] hover:bg-white/[0.08]'
                      }`}
                    >
                      {tier.cta}
                      <ArrowUpRight size={16} />
                    </a>
                  </Magnetic>

                  <p className="mt-3.5 text-center text-xs text-[#A7A3B2]">
                    Promo berakhir <span className="font-semibold text-[#F596BA]"><PromoDate /></span>
                  </p>
                </div>
              </SpotlightCard>
            );

            return tier.isPopular ? (
              <div key={tier.id} className="home1-beam-ring rounded-[1.85rem]">
                <div className="relative z-10 h-full">{innerCard}</div>
              </div>
            ) : (
              <div key={tier.id}>{innerCard}</div>
            );
          })}
        </div>

        {/* Interactive Add-On Selector */}
        <div className="mx-auto mt-12 max-w-4xl">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F596BA]">
                Add-On Favorit Customer
              </p>
              <h3 className="mt-1 text-xl font-bold text-white sm:text-2xl">
                Pilih Tambahan untuk Hitung Estimasi
              </h3>
            </div>
            {selectedAddOns.length > 0 && (
              <button
                type="button"
                onClick={() => setSelectedAddOns([])}
                className="self-start text-xs font-semibold text-[#F596BA] underline sm:self-auto"
              >
                Reset add-on ({selectedAddOns.length})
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
                  className={`flex flex-col justify-between rounded-2xl border p-5 text-left transition-colors duration-200 ${
                    selected
                      ? 'border-[#E85C90] bg-[#E85C90]/12'
                      : 'border-white/10 bg-[#16161C] hover:border-[#E85C90]/40'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-white">{addon.title}</span>
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                          selected
                            ? 'border-[#E85C90] bg-[#E85C90] text-white'
                            : 'border-white/20 text-[#A7A3B2]'
                        }`}
                      >
                        {selected ? <Check size={13} /> : <Plus size={13} />}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm font-bold text-[#F596BA] tabular-nums">
                      {addon.priceLabel}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#A7A3B2]">{addon.description}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Unlimited Guarantee */}
        {activeTab === 'photobooth' && (
          <div className="mx-auto mt-8 max-w-4xl rounded-3xl border border-white/10 bg-[#16161C] p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3.5">
              <div className="flex items-center gap-2">
                <ShieldCheck size={18} className="shrink-0 text-[#E85C90]" />
                <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-white sm:text-sm">
                  Sistem Foto &amp; Garansi 100% True Unlimited
                </h3>
              </div>
              <span className="text-xs font-medium text-[#A7A3B2]">Tanpa Biaya Tersembunyi</span>
            </div>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div className="space-y-2.5">
                {UNLIMITED_TERMS.sessionRules.map((rule) => (
                  <p key={rule.title} className="text-xs leading-relaxed text-[#D1CDD9]">
                    <strong className="text-white">{rule.title}:</strong> {rule.detail}
                  </p>
                ))}
              </div>
              <div className="space-y-2.5">
                {UNLIMITED_TERMS.outputRules.map((rule) => (
                  <p key={rule.title} className="text-xs leading-relaxed text-[#D1CDD9]">
                    <strong className="text-white">{rule.title}:</strong> {rule.detail}
                  </p>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="mt-9 text-center">
          <a
            href={buildWhatsAppUrl('Halo Komukuna, saya ingin konsultasi paket custom untuk event saya.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-2.5 text-xs font-semibold text-[#E2DFEA] transition-colors hover:border-[#E85C90] hover:text-white"
          >
            Butuh Paket Custom? Hubungi {PHONE_DISPLAY}
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
