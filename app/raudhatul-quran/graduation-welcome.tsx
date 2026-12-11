'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import type { BoothKind } from './album-config';
import { GRADUATION_EVENT } from './event-config';
import styles from './graduation-welcome.module.css';

type Phase = 'idle' | 'loading' | 'charged' | 'opening' | 'reveal';

const PROGRESS_DURATION_MS = 2600;
const CHARGED_HOLD_MS = 480;
const SYAHADAH_HOLD_MS = 1650;
const REVEAL_DURATION_MS = 640;

// Smooth 1-100% progress driven by rAF with direct DOM updates for steady 60/120Hz pacing.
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
      // Unhurried smooth ease-out curve across 2.6 seconds.
      const eased = 1 - Math.pow(1 - linear, 2.4);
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
        <span>MEMBUKA SYAHADAH KENANGAN</span>
        <span ref={numberRef} className={styles.percentage} aria-hidden="true">
          1%
        </span>
      </div>
      <div
        ref={progressRef}
        className={styles.progressTrack}
        role="progressbar"
        aria-label="Progres animasi pembuka galeri wisuda"
        aria-valuemin={1}
        aria-valuemax={100}
        aria-valuenow={1}
      >
        <span ref={barRef} className={styles.progressFill} />
      </div>
    </div>
  );
}

export default function GraduationWelcome({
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
  const [scrollSettled, setScrollSettled] = useState(false);
  const startedRef = useRef(false);
  const enteredRef = useRef(false);
  const revealingRef = useRef(false);

  const headingRef = useRef<HTMLDivElement>(null);
  const sealRef = useRef<HTMLButtonElement>(null);
  const ribbonRef = useRef<HTMLDivElement>(null);
  const closedRollRef = useRef<HTMLDivElement>(null);
  const rollerLeftTrackRef = useRef<HTMLDivElement>(null);
  const rollerRightTrackRef = useRef<HTMLDivElement>(null);
  const syahadahRef = useRef<HTMLDivElement>(null);
  const syahadahSheenRef = useRef<HTMLSpanElement>(null);
  const syahadahFrameRef = useRef<HTMLDivElement>(null);
  const syahadahTextRef = useRef<HTMLDivElement>(null);

  const completeProgress = useCallback(() => setPhase('charged'), []);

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

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    if (phase === 'charged') {
      timer = setTimeout(() => setPhase('opening'), CHARGED_HOLD_MS);
    } else if (phase === 'reveal') {
      timer = setTimeout(enter, REVEAL_DURATION_MS);
    }
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [phase, enter]);

  useEffect(() => {
    if (phase !== 'opening') return;
    let cancelled = false;
    let holdTimer: ReturnType<typeof setTimeout> | undefined;
    const animations: Animation[] = [];

    const play = (
      element: HTMLElement | null,
      frames: Keyframe[],
      options: KeyframeAnimationOptions,
    ) => {
      if (!element) return Promise.resolve();
      const animation = element.animate(frames, { fill: 'forwards', ...options });
      animations.push(animation);
      return animation.finished;
    };

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    async function unfurlSyahadah() {
      const easeOut = 'cubic-bezier(0.23, 1, 0.32, 1)';
      const easeSilk = 'cubic-bezier(0.22, 1, 0.36, 1)';
      const unfurlDuration = reduceMotion ? 760 : 1120;

      // Every roller track spans 26% of the stage width, matching the 26% clip-path inset on both sides.
      // Animating ±100% keeps both gold rods pixel-locked to the unfurling parchment edges at any viewport.
      await Promise.all([
        play(
          sealRef.current,
          reduceMotion
            ? [{ opacity: 1 }, { opacity: 0 }]
            : [
                { opacity: 1, transform: 'translate(-50%, -50%) scale(1)', offset: 0 },
                { opacity: 1, transform: 'translate(-50%, -50%) scale(1.07)', offset: 0.35 },
                { opacity: 0, transform: 'translate(-50%, -50%) scale(0.88) translateY(8px)', offset: 1 },
              ],
          { duration: reduceMotion ? 260 : 380, easing: easeOut },
        ),
        play(
          ribbonRef.current,
          reduceMotion
            ? [{ opacity: 1 }, { opacity: 0 }]
            : [
                { opacity: 1, transform: 'translateX(-50%) scaleY(1)' },
                { opacity: 0, transform: 'translateX(-50%) scaleY(0.92) translateY(10px)' },
              ],
          { duration: reduceMotion ? 280 : 400, delay: 60, easing: easeOut },
        ),
        play(
          closedRollRef.current,
          [{ opacity: 1 }, { opacity: 0 }],
          { duration: reduceMotion ? 300 : 400, delay: 160, easing: easeOut },
        ),
        play(
          rollerLeftTrackRef.current,
          [{ transform: 'translateX(0%)' }, { transform: 'translateX(-100%)' }],
          { duration: unfurlDuration, delay: 180, easing: easeSilk },
        ),
        play(
          rollerRightTrackRef.current,
          [{ transform: 'translateX(0%)' }, { transform: 'translateX(100%)' }],
          { duration: unfurlDuration, delay: 180, easing: easeSilk },
        ),
        play(
          syahadahRef.current,
          [
            { opacity: 0, clipPath: 'inset(0 26% 0 26%)', offset: 0 },
            { opacity: 1, clipPath: 'inset(0 22% 0 22%)', offset: 0.14 },
            { opacity: 1, clipPath: 'inset(0 0% 0 0%)', offset: 1 },
          ],
          { duration: unfurlDuration, delay: 180, easing: easeSilk },
        ),
        play(
          syahadahFrameRef.current,
          [{ opacity: 0 }, { opacity: 1 }],
          { duration: 480, delay: reduceMotion ? 360 : 520, easing: easeOut },
        ),
        play(
          syahadahTextRef.current,
          reduceMotion
            ? [{ opacity: 0 }, { opacity: 1 }]
            : [
                { opacity: 0, transform: 'translateY(10px)' },
                { opacity: 1, transform: 'translateY(0px)' },
              ],
          { duration: reduceMotion ? 480 : 680, delay: reduceMotion ? 420 : 580, easing: easeOut },
        ),
        play(
          syahadahSheenRef.current,
          [
            { opacity: 0, transform: 'translateX(-125%) skewX(-18deg)', offset: 0 },
            { opacity: 0.7, transform: 'translateX(0%) skewX(-18deg)', offset: 0.48 },
            { opacity: 0, transform: 'translateX(130%) skewX(-18deg)', offset: 1 },
          ],
          { duration: 920, delay: reduceMotion ? 480 : 680, easing: easeSilk },
        ),
        play(headingRef.current, [{ opacity: 1 }, { opacity: 0.68 }], {
          duration: 500,
          delay: 220,
          easing: easeOut,
        }),
      ]);

      if (cancelled) return;
      // Lock the final opened geometry in CSS state before the hold/reveal phase so cleanup never snaps rollers back.
      setScrollSettled(true);

      await new Promise<void>((resolve) => {
        holdTimer = setTimeout(resolve, reduceMotion ? 1200 : SYAHADAH_HOLD_MS);
      });
      if (!cancelled) reveal();
    }

    void unfurlSyahadah().catch(() => {
      // Cancellation is expected on skip/unmount; skip stays usable.
    });

    return () => {
      cancelled = true;
      if (holdTimer) clearTimeout(holdTimer);
      for (const animation of animations) {
        animation.cancel();
      }
    };
  }, [phase, reveal]);

  function openScroll() {
    if (startedRef.current || revealingRef.current) return;
    startedRef.current = true;
    setPhase('loading');
  }

  const busy = phase !== 'idle';
  const ctaLabel =
    targetBooth === 'videobooth'
      ? 'Buka Galeri Videobooth'
      : targetBooth === 'photobooth'
        ? 'Buka Galeri Photobooth'
        : 'Buka Syahadah Kenangan';

  const status =
    phase === 'charged'
      ? '100% — Syahadah siap dibuka.'
      : phase === 'opening'
        ? 'Membuka kenangan Wisuda Tahfidz Ke-III.'
        : phase === 'reveal'
          ? 'Selamat datang di galeri wisuda.'
          : phase === 'loading'
            ? 'Menyiapkan koleksi foto & video wisuda…'
            : 'Sentuh segel emas atau tombol di atas untuk membuka.';

  return (
    <section
      className={styles.welcome}
      data-phase={phase}
      data-color-mode={colorMode}
      data-scroll-settled={scrollSettled ? 'true' : 'false'}
      aria-labelledby="welcome-title"
    >
      <div className={styles.backdrop} aria-hidden="true" />

      <div className={styles.welcomeHeader}>
        <div className={styles.themeControl}>{themeControl}</div>
        <div className={styles.topline}>
          <span>{GRADUATION_EVENT.dateShort}</span>
          <span aria-hidden="true">·</span>
          <span>{GRADUATION_EVENT.location.toUpperCase()}</span>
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
          <div className={styles.logoMark}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={GRADUATION_EVENT.logo}
              alt={`Logo ${GRADUATION_EVENT.institution}`}
              className={styles.logoImg}
            />
          </div>
          <p className={styles.eyebrow}>GALERI RESMI WISUDA</p>
          <h1 id="welcome-title">{GRADUATION_EVENT.title}</h1>
          <p className={styles.eventMeta}>
            <time dateTime={GRADUATION_EVENT.date}>{GRADUATION_EVENT.dateLabel}</time>
            <span aria-hidden="true">·</span>
            <span>{GRADUATION_EVENT.location}</span>
          </p>
        </div>

        <div className={styles.scrollScene}>
          <div className={styles.scrollFloat}>
            <div className={styles.scrollDrift}>
              <div className={styles.scrollStage}>
                {/* Unfurled Syahadah Parchment */}
                <div className={styles.syahadahCard} ref={syahadahRef} aria-hidden={phase === 'idle'}>
                  <span className={styles.parchmentEdgeShade} aria-hidden="true" />
                  <span className={styles.syahadahSheen} ref={syahadahSheenRef} aria-hidden="true" />
                  <span className={styles.syahadahWatermark} aria-hidden="true">
                    RQ
                  </span>

                  <div className={styles.syahadahFrame} ref={syahadahFrameRef} aria-hidden="true">
                    <span className={`${styles.frameCorner} ${styles.cornerTL}`} />
                    <span className={`${styles.frameCorner} ${styles.cornerTR}`} />
                    <span className={`${styles.frameCorner} ${styles.cornerBL}`} />
                    <span className={`${styles.frameCorner} ${styles.cornerBR}`} />
                  </div>

                  <div className={styles.syahadahInner} ref={syahadahTextRef}>
                    <span className={styles.syahadahEyebrow}>
                      <span className={styles.eyebrowDot} aria-hidden="true" />
                      SYAHADAH KENANGAN
                      <span className={styles.eyebrowDot} aria-hidden="true" />
                    </span>
                    <strong className={styles.syahadahTitle}>{GRADUATION_EVENT.title}</strong>
                    <div className={styles.syahadahDivider} aria-hidden="true">
                      <span className={styles.dividerLine} />
                      <span className={styles.dividerDiamond} />
                      <span className={styles.dividerLine} />
                    </div>
                    <p className={styles.syahadahSub}>{GRADUATION_EVENT.institution}</p>
                    <span className={styles.syahadahMeta}>
                      {GRADUATION_EVENT.dateLabel} · {GRADUATION_EVENT.location}
                    </span>
                  </div>
                </div>

                {/* Closed Rolled Parchment (exact 26%..74% span matching roller tracks) */}
                <div className={styles.closedRoll} ref={closedRollRef} aria-hidden="true">
                  <span className={styles.rollTrimTop} />
                  <span className={styles.rollSheen} />
                  <span className={styles.rollTrimBottom} />
                </div>

                {/* Satin Ribbon Band */}
                <div className={styles.ribbonBand} ref={ribbonRef} aria-hidden="true">
                  <span className={styles.ribbonTailLeft} />
                  <span className={styles.ribbonTailRight} />
                </div>

                {/* Percentage-locked Roller Tracks (26% width each -> ±100% lands cleanly at stage edges) */}
                <div className={styles.rollerTrackLeft} ref={rollerLeftTrackRef} aria-hidden="true">
                  <span className={styles.roller}>
                    <span className={`${styles.rollerFinial} ${styles.finialTop}`} />
                    <span className={`${styles.rollerFinial} ${styles.finialBottom}`} />
                  </span>
                </div>
                <div className={styles.rollerTrackRight} ref={rollerRightTrackRef} aria-hidden="true">
                  <span className={styles.roller}>
                    <span className={`${styles.rollerFinial} ${styles.finialTop}`} />
                    <span className={`${styles.rollerFinial} ${styles.finialBottom}`} />
                  </span>
                </div>

                {/* Interactive Gold Medallion Seal */}
                <button
                  type="button"
                  ref={sealRef}
                  className={styles.seal}
                  onClick={openScroll}
                  aria-disabled={busy}
                  aria-label="Sentuh segel emas untuk membuka syahadah kenangan dan galeri wisuda"
                >
                  <span>RQ</span>
                </button>
              </div>
            </div>
          </div>
          <span className={styles.scrollShadow} aria-hidden="true" />
        </div>

        <div className={styles.invitation}>
          <button
            type="button"
            className={styles.openButton}
            onClick={openScroll}
            aria-disabled={busy}
          >
            {phase === 'idle' && (
              <>
                <span className={styles.openButtonText}>{ctaLabel}</span>
                <ArrowRight size={15} className={styles.openButtonArrow} aria-hidden="true" />
              </>
            )}
            {phase === 'loading' && <span className={styles.openButtonText}>Membuka Syahadah…</span>}
            {phase === 'charged' && (
              <>
                <Check size={15} aria-hidden="true" />
                <span className={styles.openButtonText}>Siap dibuka</span>
              </>
            )}
            {(phase === 'opening' || phase === 'reveal') && (
              <span className={styles.openButtonText}>Selamat Datang</span>
            )}
          </button>

          <div
            className={styles.progressSlot}
            data-visible={phase === 'loading' || phase === 'charged'}
          >
            {(phase === 'loading' || phase === 'charged') && (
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
