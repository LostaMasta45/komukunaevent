'use client';

import { useEffect, useState } from 'react';
import { X, Play, Images } from 'lucide-react';
import Image from '@/components/OptimizedImage';
import OnDemandVideo from '@/components/komukuna-event/OnDemandVideo';
import type { PhotoboothItemProps } from '@/components/komukuna-event/BentoGridSpotlight';
import { plainTitle } from '@/components/komukuna-event/portfolio-types';
import { getVideoThumbnail } from '@/lib/cloudinary-videos';

export type LightboxPayload =
  | { kind: 'album'; album: PhotoboothItemProps }
  | { kind: 'video'; title: string; src: string };

export default function MediaLightboxModal({
  payload,
  onClose,
  theme = 'dark',
}: {
  payload: LightboxPayload | null;
  onClose: () => void;
  theme?: 'dark' | 'light';
}) {
  const [activeTab, setActiveTab] = useState<'video' | 'template' | 'print' | 'raw' | 'bts'>('print');

  useEffect(() => {
    if (!payload) return;
    setActiveTab('print');
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [payload, onClose]);

  if (!payload) return null;

  const isDark = theme === 'dark';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={payload.kind === 'album' ? plainTitle(payload.album.title) : payload.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-3 sm:p-6 backdrop-blur-sm"
    >
      <div
        className={`relative w-full max-w-4xl max-h-[92dvh] flex flex-col overflow-hidden rounded-3xl border shadow-2xl ${
          isDark
            ? 'bg-[#14141A] border-white/15 text-[#F8F7FA]'
            : 'bg-white border-[#E5DFEE] text-[#14121A]'
        }`}
      >
        <div
          className={`flex items-center justify-between gap-3 px-4 py-3.5 sm:px-6 sm:py-4 border-b ${
            isDark ? 'border-white/10' : 'border-[#E5DFEE]'
          }`}
        >
          <div className="min-w-0">
            <p className={`text-[11px] font-semibold uppercase tracking-[0.14em] ${isDark ? 'text-[#F596BA]' : 'text-[#B83267]'}`}>
              {payload.kind === 'album' ? payload.album.badge : '360° Videobooth Showcase'}
            </p>
            <h3 className="truncate text-base sm:text-xl font-bold">
              {payload.kind === 'album' ? plainTitle(payload.album.title) : payload.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup preview"
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors ${
              isDark
                ? 'border-white/15 bg-white/5 hover:bg-white/15 text-white'
                : 'border-[#E5DFEE] bg-[#F3EFF7] hover:bg-[#E5DFEE] text-[#14121A]'
            }`}
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {payload.kind === 'video' ? (
            <div className="mx-auto aspect-[9/16] max-h-[70dvh] w-full max-w-[360px] overflow-hidden rounded-2xl bg-black">
              <OnDemandVideo
                src={payload.src}
                poster={getVideoThumbnail(payload.src)}
                title={payload.title}
                fullscreen
                sizes="360px"
              />
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    ['print', 'Hasil Cetak'],
                    ['template', 'Template Custom'],
                    ['raw', 'File Raw'],
                    ['bts', 'Foto BTS'],
                    ['video', 'Video BTS'],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setActiveTab(key)}
                    className={`inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      activeTab === key
                        ? 'bg-[#E85C90] text-white'
                        : isDark
                          ? 'bg-white/5 text-white/75 hover:bg-white/10'
                          : 'bg-[#F3EFF7] text-[#5B5568] hover:bg-[#E5DFEE]'
                    }`}
                  >
                    {key === 'video' ? <Play size={13} /> : <Images size={13} />}
                    {label}
                  </button>
                ))}
              </div>

              {activeTab === 'video' ? (
                <div className="mx-auto aspect-[9/16] max-h-[62dvh] w-full max-w-[340px] overflow-hidden rounded-2xl bg-black">
                  <OnDemandVideo
                    src={payload.album.videoSrc}
                    poster={payload.album.posterImage || payload.album.btsImage}
                    title={plainTitle(payload.album.title)}
                    fullscreen
                    sizes="340px"
                  />
                </div>
              ) : (
                <div className="relative mx-auto h-[55dvh] sm:h-[60dvh] w-full overflow-hidden rounded-2xl bg-black/15">
                  <Image
                    src={
                      activeTab === 'template'
                        ? payload.album.templateImage
                        : activeTab === 'print'
                          ? payload.album.printImage
                          : activeTab === 'raw'
                            ? payload.album.rawImage
                            : payload.album.btsImage
                    }
                    alt={`${plainTitle(payload.album.title)} - ${activeTab}`}
                    fill
                    sizes="(max-width: 768px) 95vw, 820px"
                    quality={75}
                    className="object-contain"
                  />
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
