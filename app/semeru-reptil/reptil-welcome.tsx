'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { ArrowRight, Check, Compass } from 'lucide-react';
import type { BoothKind } from './album-config';
import { SEMERU_REPTIL_EVENT } from './event-config';
import styles from './reptil-welcome.module.css';

type Phase = 'idle' | 'loading' | 'opening' | 'reveal';

const PROGRESS_DURATION_MS = 2000;
const PASSPORT_HOLD_MS = 720;
const REVEAL_DURATION_MS = 560;

// Smooth 1-100% progress over exactly 2.0s via rAF direct DOM updates (60/120Hz smooth).
function OpeningProgress({ running, onComplete }: { running: boolean; onComplete: () => void }) {
  const numberRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!running) return;
    let rafId = 0;
    let startTime: number | null = null;
    let lastValue = 0;

    const paint = (progress: number, value: number) => {
      if (barRef.current) barRef.current.style.transform = `scaleX(${Math.max(0.01, progress)})`;
      if (value !== lastValue) {
        lastValue = value;
        if (numberRef.current) numberRef.current.textContent = `${value}%`;
        progressRef.current?.setAttribute('aria-valuenow', String(value));
      }
    };

    paint(0.01, 1);

    const tick = (now: number) => {
      if (startTime === null) startTime = now;
      const elapsed = now - startTime;
      const linear = Math.min(1, elapsed / PROGRESS_DURATION_MS);
      const eased = 1 - Math.pow(1 - linear, 2.1);
      const value = Math.min(100, Math.max(1, Math.round(1 + eased * 99)));
      paint(eased, value);

      if (linear < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        paint(1, 100);
        onComplete();
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [running, onComplete]);

  return (
    <div className={styles.progress}>
      <div className={styles.progressHeading}>
        <span>MEMBUKA GERBANG REPTIL LAND</span>
        <span ref={numberRef} className={styles.percentage} aria-hidden="true">
          1%
        </span>
      </div>
      <div
        ref={progressRef}
        className={styles.progressTrack}
        role="progressbar"
        aria-label="Progres pembuka galeri Semeru Reptil Land"
        aria-valuemin={1}
        aria-valuemax={100}
        aria-valuenow={1}
      >
        <span ref={barRef} className={styles.progressFill} />
      </div>
    </div>
  );
}

function JungleDoorSvg({ side }: { side: 'left' | 'right' }) {
  const id = `door-${side}`;
  return (
    <svg
      viewBox="0 0 260 240"
      preserveAspectRatio="none"
      fill="none"
      className={side === 'left' ? styles.doorSvgLeft : styles.doorSvgRight}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${id}-base`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0D4B28" />
          <stop offset="55%" stopColor="#09361D" />
          <stop offset="100%" stopColor="#052112" />
        </linearGradient>
        <linearGradient id={`${id}-leaf1`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#22C55E" />
          <stop offset="55%" stopColor="#15803D" />
          <stop offset="100%" stopColor="#0B4A27" />
        </linearGradient>
        <linearGradient id={`${id}-leaf2`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#84CC16" />
          <stop offset="55%" stopColor="#16A34A" />
          <stop offset="100%" stopColor="#0F5132" />
        </linearGradient>
        <linearGradient id={`${id}-gold`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.2" />
          <stop offset="50%" stopColor="#FACC15" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#FEF08A" stopOpacity="0.2" />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width="260" height="240" fill={`url(#${id}-base)`} />
      <path
        d="M-10 -10 C75 -4, 168 24, 248 86 C188 94, 126 84, 62 56 C128 102, 194 128, 256 132 C178 164, 92 166, -10 144 Z"
        fill={`url(#${id}-leaf1)`}
        opacity="0.72"
      />
      <path
        d="M-10 88 C68 74, 152 104, 236 164 C172 182, 114 180, 56 162 C112 198, 174 224, 238 246 L-10 246 Z"
        fill={`url(#${id}-leaf2)`}
        opacity="0.82"
      />
      <path
        d="M0 44 C78 60, 154 88, 226 122"
        stroke="#D9F99D"
        strokeOpacity="0.34"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M0 154 C72 170, 138 194, 204 224"
        stroke="#BEF264"
        strokeOpacity="0.28"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <rect x="257" y="10" width="3" height="220" rx="1.5" fill={`url(#${id}-gold)`} />
    </svg>
  );
}

export default function ReptilWelcome({
  onEnter,
  onReveal,
  colorMode,
  themeControl,
  targetBooth,
}: {
  onEnter: () => void;
  onReveal: () => void;
  colorMode: 'light' | 'dark';
  themeControl: ReactNode;
  targetBooth: BoothKind | null;
}) {
  const [phase, setPhase] = useState<Phase>('idle');
  const [gateSettled, setGateSettled] = useState(false);
  const startedRef = useRef(false);
  const enteredRef = useRef(false);
  const revealingRef = useRef(false);
  const animationsRef = useRef<Animation[]>([]);
  const holdTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const headingRef = useRef<HTMLDivElement>(null);
  const sealRef = useRef<HTMLButtonElement>(null);
  const doorLeftRef = useRef<HTMLDivElement>(null);
  const doorRightRef = useRef<HTMLDivElement>(null);
  const passportRef = useRef<HTMLDivElement>(null);
  const passportSheenRef = useRef<HTMLSpanElement>(null);
  const passportInnerRef = useRef<HTMLDivElement>(null);
  const petTLRef = useRef<HTMLDivElement>(null);
  const petTRRef = useRef<HTMLDivElement>(null);
  const petBLRef = useRef<HTMLDivElement>(null);
  const petBRRef = useRef<HTMLDivElement>(null);

  // Cleanup all WAAPI animations ONLY on unmount so transitioning opening -> reveal NEVER snaps!
  useEffect(() => {
    return () => {
      if (holdTimerRef.current) clearTimeout(holdTimerRef.current);
      for (const anim of animationsRef.current) {
        anim.cancel();
      }
      animationsRef.current = [];
    };
  }, []);

  const enter = useCallback(() => {
    if (enteredRef.current) return;
    enteredRef.current = true;
    onEnter();
  }, [onEnter]);

  const reveal = useCallback(() => {
    if (revealingRef.current) return;
    revealingRef.current = true;
    startedRef.current = true;
    onReveal();
    setPhase('reveal');
  }, [onReveal]);

  // Go straight into opening the exact frame progress reaches 100% — zero stall or jump!
  const completeProgress = useCallback(() => {
    if (revealingRef.current) return;
    setPhase('opening');
  }, []);

  useEffect(() => {
    if (phase !== 'reveal') return;
    const timer = setTimeout(enter, REVEAL_DURATION_MS);
    return () => clearTimeout(timer);
  }, [phase, enter]);

  useEffect(() => {
    if (phase !== 'opening') return;
    let cancelled = false;

    const play = (
      element: HTMLElement | null,
      frames: Keyframe[],
      options: KeyframeAnimationOptions,
    ) => {
      if (!element) return Promise.resolve();
      const animation = element.animate(frames, { fill: 'forwards', ...options });
      animationsRef.current.push(animation);
      return animation.finished;
    };

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    async function openJungleGate() {
      const easeOut = 'cubic-bezier(0.23, 1, 0.32, 1)';
      const easeSilk = 'cubic-bezier(0.22, 1, 0.36, 1)';
      const doorDuration = reduceMotion ? 420 : 780;

      // Start smoothly from each element's exact resting geometry — zero snap!
      await Promise.all([
        play(
          sealRef.current,
          reduceMotion
            ? [{ opacity: 1 }, { opacity: 0 }]
            : [
                { opacity: 1, transform: 'translate(-50%, -50%) scale(1.04)', offset: 0 },
                { opacity: 0, transform: 'translate(-50%, -50%) scale(0.84)', offset: 1 },
              ],
          { duration: reduceMotion ? 180 : 280, easing: easeOut },
        ),
        play(
          doorLeftRef.current,
          reduceMotion
            ? [{ opacity: 1 }, { opacity: 0 }]
            : [
                { transform: 'translate3d(0%, 0, 0)', opacity: 1, offset: 0 },
                { transform: 'translate3d(-76%, 0, 0)', opacity: 0.9, offset: 0.65 },
                { transform: 'translate3d(-104%, 0, 0)', opacity: 0, offset: 1 },
              ],
          { duration: doorDuration, easing: easeSilk },
        ),
        play(
          doorRightRef.current,
          reduceMotion
            ? [{ opacity: 1 }, { opacity: 0 }]
            : [
                { transform: 'translate3d(0%, 0, 0)', opacity: 1, offset: 0 },
                { transform: 'translate3d(76%, 0, 0)', opacity: 0.9, offset: 0.65 },
                { transform: 'translate3d(104%, 0, 0)', opacity: 0, offset: 1 },
              ],
          { duration: doorDuration, easing: easeSilk },
        ),
        play(
          passportRef.current,
          reduceMotion
            ? [{ opacity: 0 }, { opacity: 1 }]
            : [
                { opacity: 0.25, transform: 'scale(0.96)' },
                { opacity: 1, transform: 'scale(1)' },
              ],
          { duration: reduceMotion ? 320 : 660, delay: 30, easing: easeSilk },
        ),
        play(
          passportInnerRef.current,
          reduceMotion
            ? [{ opacity: 0 }, { opacity: 1 }]
            : [
                { opacity: 0, transform: 'translate3d(0, 10px, 0) scale(0.98)' },
                { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' },
              ],
          { duration: reduceMotion ? 300 : 520, delay: reduceMotion ? 120 : 180, easing: easeOut },
        ),
        play(
          passportSheenRef.current,
          [
            { opacity: 0, transform: 'translate3d(-135%, 0, 0) skewX(-18deg)', offset: 0 },
            { opacity: 0.7, transform: 'translate3d(0%, 0, 0) skewX(-18deg)', offset: 0.48 },
            { opacity: 0, transform: 'translate3d(140%, 0, 0) skewX(-18deg)', offset: 1 },
          ],
          { duration: 720, delay: reduceMotion ? 180 : 260, easing: easeSilk },
        ),
        // Four 3D reptiles smoothly step outward to frame the revealed card cleanly
        play(
          petTLRef.current,
          reduceMotion
            ? [{ opacity: 1 }, { opacity: 1 }]
            : [
                { transform: 'translate3d(0, 0, 0) scale(1) rotate(0deg)' },
                { transform: 'translate3d(-24%, -16%, 0) scale(1.03) rotate(-5deg)' },
              ],
          { duration: 680, delay: 20, easing: easeSilk },
        ),
        play(
          petTRRef.current,
          reduceMotion
            ? [{ opacity: 1 }, { opacity: 1 }]
            : [
                { transform: 'translate3d(0, 0, 0) scale(1) rotate(0deg)' },
                { transform: 'translate3d(24%, -14%, 0) scale(1.03) rotate(5deg)' },
              ],
          { duration: 680, delay: 55, easing: easeSilk },
        ),
        play(
          petBLRef.current,
          reduceMotion
            ? [{ opacity: 1 }, { opacity: 1 }]
            : [
                { transform: 'translate3d(0, 0, 0) scale(1) rotate(0deg)' },
                { transform: 'translate3d(-24%, 16%, 0) scale(1.03) rotate(-4deg)' },
              ],
          { duration: 680, delay: 90, easing: easeSilk },
        ),
        play(
          petBRRef.current,
          reduceMotion
            ? [{ opacity: 1 }, { opacity: 1 }]
            : [
                { transform: 'translate3d(0, 0, 0) scale(1) rotate(0deg)' },
                { transform: 'translate3d(24%, 16%, 0) scale(1.03) rotate(4deg)' },
              ],
          { duration: 680, delay: 125, easing: easeSilk },
        ),
        play(headingRef.current, [{ opacity: 1 }, { opacity: 0.78 }], {
          duration: 380,
          delay: 60,
          easing: easeOut,
        }),
      ]);

      if (cancelled) return;
      setGateSettled(true);

      await new Promise<void>((resolve) => {
        holdTimerRef.current = setTimeout(resolve, reduceMotion ? 560 : PASSPORT_HOLD_MS);
      });
      if (!cancelled) reveal();
    }

    void openJungleGate().catch(() => {
      // Cancellation is expected on unmount; skip stays usable.
    });

    return () => {
      cancelled = true;
    };
  }, [phase, reveal]);

  function openGate() {
    if (startedRef.current || revealingRef.current) return;
    startedRef.current = true;
    // Warm-preload the 4 tiny Hero WebP reptiles (~123 KB total) during the 2s loading animation so Hero paints in 0ms!
    for (const src of [
      '/semeru-reptil/iguana.webp',
      '/semeru-reptil/albino-python.webp',
      '/semeru-reptil/tortoise.webp',
      '/semeru-reptil/treefrog.webp',
    ]) {
      const img = new Image();
      img.decoding = 'async';
      img.src = src;
    }
    setPhase('loading');
  }

  const busy = phase !== 'idle';
  const showProgress = phase !== 'idle';
  const ctaLabel =
    targetBooth === 'videobooth'
      ? 'Buka Galeri Videobooth 360°'
      : targetBooth === 'photobooth'
        ? 'Buka Galeri Photobooth'
        : 'Masuk ke Galeri Reptil';

  const status =
    phase === 'opening'
      ? '100% — Membuka gerbang Semeru Reptil Land…'
      : phase === 'reveal'
        ? 'Selamat datang di galeri Semeru Reptil Land!'
        : phase === 'loading'
          ? 'Para sahabat reptil sedang menyiapkan galeri…'
          : 'Sentuh medali tengah atau tombol di atas untuk masuk.';

  return (
    <section
      className={styles.welcome}
      data-phase={phase}
      data-color-mode={colorMode}
      data-gate-settled={gateSettled ? 'true' : 'false'}
      aria-labelledby="welcome-title"
    >
      <div className={styles.backdrop} aria-hidden="true">
        <span className={`${styles.firefly} ${styles.firefly1}`} />
        <span className={`${styles.firefly} ${styles.firefly2}`} />
        <span className={`${styles.firefly} ${styles.firefly3}`} />
        <span className={`${styles.firefly} ${styles.firefly4}`} />
      </div>

      <div className={styles.welcomeHeader}>
        <div className={styles.themeControl}>{themeControl}</div>
        <div className={styles.topline}>
          <span>{SEMERU_REPTIL_EVENT.dateShort}</span>
          <span aria-hidden="true">·</span>
          <span>PASAR SEMERU MOJOKERTO</span>
        </div>
        <button
          type="button"
          className={styles.skip}
          onClick={reveal}
          disabled={phase === 'reveal'}
        >
          Lewati <ArrowRight size={14} aria-hidden="true" />
        </button>
      </div>

      <div className={styles.composition}>
        <div className={styles.heading} ref={headingRef}>
          <div className={styles.collabPill}>
            <span>PASAR SEMERU REPTIL LAND</span>
            <span className={styles.collabDot} aria-hidden="true" />
            <span>KOMUKUNA STUDIO</span>
          </div>
          <h1 id="welcome-title">{SEMERU_REPTIL_EVENT.title}</h1>
          <p className={styles.eventMeta}>
            <span>{SEMERU_REPTIL_EVENT.dateLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{SEMERU_REPTIL_EVENT.timeLabel}</span>
          </p>
        </div>

        <div className={styles.portalScene}>
          <div className={styles.portalFloat}>
            <div className={styles.portalStage}>
              {/* Four 3D Reptile Guardians — tiny WebP with explicit dimensions & high priority for instant paint */}
              <div className={`${styles.petSlot} ${styles.petTL}`} ref={petTLRef} aria-hidden="true">
                <div className={styles.petEnergy}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/semeru-reptil/chameleon.webp"
                    alt=""
                    width={322}
                    height={360}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className={styles.petImg}
                  />
                </div>
              </div>
              <div className={`${styles.petSlot} ${styles.petTR}`} ref={petTRRef} aria-hidden="true">
                <div className={styles.petEnergy}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/semeru-reptil/snake.webp"
                    alt=""
                    width={350}
                    height={360}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className={styles.petImg}
                  />
                </div>
              </div>
              <div className={`${styles.petSlot} ${styles.petBL}`} ref={petBLRef} aria-hidden="true">
                <div className={styles.petEnergy}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/semeru-reptil/gecko.webp"
                    alt=""
                    width={280}
                    height={360}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className={styles.petImg}
                  />
                </div>
              </div>
              <div className={`${styles.petSlot} ${styles.petBR}`} ref={petBRRef} aria-hidden="true">
                <div className={styles.petEnergy}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/semeru-reptil/dragon.webp"
                    alt=""
                    width={344}
                    height={360}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className={styles.petImg}
                  />
                </div>
              </div>

              {/* Cleanly framed Gate Window: botanical doors retract INSIDE the gold border */}
              <div className={styles.gateWindow}>
                <div
                  className={styles.passportCard}
                  ref={passportRef}
                  aria-hidden={phase === 'idle'}
                >
                  <span className={styles.passportSheen} ref={passportSheenRef} aria-hidden="true" />
                  <div className={styles.passportInner} ref={passportInnerRef}>
                    <span className={styles.passportEyebrow}>GALERI RESMI · PASAR SEMERU</span>
                    <strong className={styles.passportTitle}>{SEMERU_REPTIL_EVENT.title}</strong>
                    <p className={styles.passportTagline}>{SEMERU_REPTIL_EVENT.tagline}</p>
                    <span className={styles.passportMeta}>
                      <span>{SEMERU_REPTIL_EVENT.dateLabel}</span>
                      <span className={styles.passportMetaTime}>
                        {SEMERU_REPTIL_EVENT.timeLabel}
                      </span>
                    </span>
                  </div>
                </div>

                {/* Seamless Double Botanical Doors */}
                <div className={styles.doorLeft} ref={doorLeftRef} aria-hidden="true">
                  <JungleDoorSvg side="left" />
                </div>
                <div className={styles.doorRight} ref={doorRightRef} aria-hidden="true">
                  <JungleDoorSvg side="right" />
                </div>
                <span className={styles.seamGlow} aria-hidden="true" />
                <span className={styles.gateInnerBorder} aria-hidden="true" />
              </div>

              {/* Interactive Golden Emblem Seal */}
              <button
                type="button"
                ref={sealRef}
                className={styles.seal}
                onClick={openGate}
                aria-disabled={busy}
                aria-label="Sentuh medali emas untuk membuka gerbang galeri Semeru Reptil Land"
              >
                <Compass size={26} strokeWidth={1.8} className={styles.sealIcon} aria-hidden="true" />
                <span>MASUK</span>
              </button>
            </div>
          </div>
          <span className={styles.portalShadow} aria-hidden="true" />
        </div>

        <div className={styles.invitation}>
          <button
            type="button"
            className={styles.openButton}
            onClick={openGate}
            aria-disabled={busy}
          >
            {phase === 'idle' && (
              <>
                <span className={styles.openButtonText}>{ctaLabel}</span>
                <ArrowRight size={16} className={styles.openButtonArrow} aria-hidden="true" />
              </>
            )}
            {phase === 'loading' && (
              <span className={styles.openButtonText}>Membuka Gerbang Rimba…</span>
            )}
            {(phase === 'opening' || phase === 'reveal') && (
              <>
                <Check size={16} aria-hidden="true" />
                <span className={styles.openButtonText}>Selamat Datang!</span>
              </>
            )}
          </button>

          {/* Stays mounted at constant height once active so finishing 100% NEVER shifts layout! */}
          <div
            className={styles.progressSlot}
            data-visible={showProgress}
            data-done={phase === 'opening' || phase === 'reveal'}
          >
            {showProgress && (
              <OpeningProgress running={phase === 'loading'} onComplete={completeProgress} />
            )}
          </div>

          <span className={styles.hint} role="status" aria-live="polite">
            {status}
          </span>
        </div>
      </div>

      <div className={styles.bottomline} aria-hidden="true">
        <span>PHOTOBOOTH &amp; VIDEOBOOTH 360°</span>
        <span>KOMUKUNA BOOTH</span>
      </div>
    </section>
  );
}
