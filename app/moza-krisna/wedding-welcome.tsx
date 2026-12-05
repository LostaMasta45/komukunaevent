'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { ArrowRight, Check, Heart } from 'lucide-react';
import { WEDDING_EVENT } from './event-config';
import styles from './wedding-welcome.module.css';

type Phase = 'idle' | 'loading' | 'charged' | 'opening' | 'reveal';

const PROGRESS_DURATION_MS = 2000;
const CHARGED_HOLD_MS = 220;
const ENVELOPE_HOLD_MS = 620;
const REVEAL_DURATION_MS = 380;

// Smooth 1-100% progress driven by rAF for exact 2s pacing across 60/120Hz displays.
// Direct DOM updates avoid re-rendering the envelope tree on every frame.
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
      // Gentle ease-out curve so 1->100% feels steady and refined over 2 seconds.
      const eased = 1 - Math.pow(1 - linear, 2.2);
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
      <div className={styles.progressHeading}><span>MEMBUKA CERITA KITA</span><span ref={numberRef} className={styles.percentage} aria-hidden="true">1%</span></div>
      <div ref={progressRef} className={styles.progressTrack} role="progressbar" aria-label="Progres animasi pembuka album" aria-valuemin={1} aria-valuemax={100} aria-valuenow={1}>
        <span ref={barRef} className={styles.progressFill} />
      </div>
    </div>
  );
}

export default function WeddingWelcome({ onEnter, onReveal, colorMode, themeControl }: { onEnter: () => void; onReveal: () => void; colorMode: 'light' | 'dark'; themeControl: ReactNode }) {
  const [phase, setPhase] = useState<Phase>('idle');
  const startedRef = useRef(false);
  const enteredRef = useRef(false);
  const revealingRef = useRef(false);
  const letterRef = useRef<HTMLDivElement>(null);
  const flapRef = useRef<HTMLDivElement>(null);
  const liningRef = useRef<HTMLDivElement>(null);
  const sealRef = useRef<HTMLButtonElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);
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
    return () => { if (timer) clearTimeout(timer); };
  }, [phase, enter]);

  useEffect(() => {
    if (phase !== 'opening') return;
    let cancelled = false;
    let holdTimer: ReturnType<typeof setTimeout> | undefined;
    const animations: Animation[] = [];
    const play = (element: HTMLElement | null, frames: Keyframe[], options: KeyframeAnimationOptions) => {
      if (!element) return Promise.resolve();
      const animation = element.animate(frames, { fill: 'forwards', ...options });
      animations.push(animation);
      return animation.finished;
    };

    // Deliberate, graceful envelope opening (~1.08s) plus a brief readable hold (~0.62s) on the card.
    async function openEnvelope() {
      const easeOut = 'cubic-bezier(0.23, 1, 0.32, 1)';
      const easeInOut = 'cubic-bezier(0.77, 0, 0.175, 1)';
      const fold: Keyframe[] = [
        { transform: 'perspective(1200px) rotateX(0deg)' },
        { transform: 'perspective(1200px) rotateX(180deg)' },
      ];

      await Promise.all([
        play(sealRef.current, [{ opacity: 1, transform: 'translateY(0) scale(1)' }, { opacity: 0, transform: 'translateY(10px) scale(0.92)' }], { duration: 260, easing: easeOut }),
        play(headingRef.current, [{ opacity: 1 }, { opacity: 0 }], { duration: 260, easing: easeOut }),
        play(captionRef.current, [{ opacity: 1 }, { opacity: 0 }], { duration: 260, easing: easeOut }),
        play(flapRef.current, fold, { duration: 640, delay: 80, easing: easeInOut }),
        play(liningRef.current, fold, { duration: 640, delay: 80, easing: easeInOut }),
        play(
          letterRef.current,
          [
            { opacity: 0, transform: 'translateY(0)', offset: 0 },
            { opacity: 1, transform: 'translateY(-35%)', offset: 0.35 },
            { opacity: 1, transform: 'translateY(-100%)', offset: 1 },
          ],
          { duration: 660, delay: 420, easing: easeOut },
        ),
      ]);

      if (cancelled) return;
      await new Promise<void>((resolve) => { holdTimer = setTimeout(resolve, ENVELOPE_HOLD_MS); });
      if (!cancelled) reveal();
    }

    void openEnvelope().catch(() => {
      // Cancellation is expected on skip/unmount; the skip control stays usable.
    });
    return () => {
      cancelled = true;
      if (holdTimer) clearTimeout(holdTimer);
      for (const animation of animations) {
        const target = (animation.effect as KeyframeEffect | null)?.target;
        if (animation.playState === 'finished' && target instanceof HTMLElement && target.isConnected) animation.commitStyles();
        animation.cancel();
      }
    };
  }, [phase, reveal]);

  function openLetter() {
    if (startedRef.current || revealingRef.current) return;
    startedRef.current = true;
    setPhase('loading');
  }

  const busy = phase !== 'idle';
  const status = phase === 'charged' ? '100%. Surat cinta siap dibuka.'
    : phase === 'opening' ? 'Untuk setiap senyum yang menjadi kenangan.'
      : phase === 'reveal' ? 'Selamat datang di cerita kami.'
        : phase === 'loading' ? 'Sedikit lagi, cerita kita dimulai.'
          : 'Sebuah album kecil untuk hari yang besar.';

  return (
    <section className={styles.welcome} data-phase={phase} data-color-mode={colorMode} aria-labelledby="welcome-title">
      <div className={styles.backdrop} aria-hidden="true" />
      <div className={styles.ambient} aria-hidden="true"><span /><span /><span /><span /><span /><span /></div>
      <span className={styles.cornerTop} aria-hidden="true" />
      <span className={styles.cornerBottom} aria-hidden="true" />
      <div className={styles.welcomeHeader}>
        <div className={styles.themeControl}>{themeControl}</div>
        <div className={styles.topline}><span>A LITTLE LOVE, SEALED FOR YOU</span><Heart size={14} strokeWidth={1} aria-hidden="true" /></div>
        <button type="button" className={styles.skip} onClick={reveal} disabled={phase === 'reveal'}>Buka album <ArrowRight size={14} aria-hidden="true" /></button>
      </div>

      <div className={styles.composition}>
        <div className={styles.heading} ref={headingRef}>
          <p className={styles.eyebrow}>THE WEDDING OF</p>
          <h1 id="welcome-title">Moza <em>&</em> Krisna</h1>
          <p className={styles.subtitle}>Sepucuk cinta, sejuta kenangan.</p>
          <p className={styles.eventDetails}><time dateTime={WEDDING_EVENT.date}>{WEDDING_EVENT.dateLabel}</time>{WEDDING_EVENT.hashtag && <><span aria-hidden="true">·</span><span>{WEDDING_EVENT.hashtag}</span></>}</p>
        </div>

        <div className={styles.envelopeScene}>
          <div className={styles.envelopeFloat}>
            <div className={styles.envelopeDrift}>
          <div className={styles.envelope}>
            <div className={styles.shell} aria-hidden="true">
              <div className={styles.envelopeBack} />
              <div className={styles.flapInner} ref={liningRef} />
              <div className={styles.envelopeFront} />
              <div className={styles.flap} ref={flapRef} />
            </div>
            <div className={styles.letter} ref={letterRef} aria-hidden={phase !== 'opening' && phase !== 'reveal'}>
              <Heart size={19} strokeWidth={1} aria-hidden="true" />
              <time className={styles.letterEyebrow} dateTime={WEDDING_EVENT.date}>{WEDDING_EVENT.dateLabel}</time>
              <span className={styles.letterNames}>Moza <i>&</i> Krisna</span>
              <span className={styles.divider} aria-hidden="true" />
              <p>Setiap senyum punya cerita.<br /><strong className={styles.letterHashtag}>{WEDDING_EVENT.names}</strong></p>
            </div>
            <button type="button" ref={sealRef} className={styles.seal} onClick={openLetter} aria-label="Buka amplop album Moza dan Krisna" aria-disabled={busy} tabIndex={phase === 'opening' || phase === 'reveal' ? -1 : 0}><span aria-hidden="true">M<i>&</i>K</span></button>
            <div ref={captionRef} className={styles.envelopeCaption} aria-hidden="true"><span>{WEDDING_EVENT.dateLabel}</span><span>Moza & Krisna</span></div>
          </div>
            </div>
          </div>
          <span className={styles.envelopeShadow} aria-hidden="true" />
        </div>

        <div className={styles.invitation}>
          <p>Untuk kamu, bagian dari hari bahagia kami.</p>
          <button type="button" className={styles.openButton} onClick={openLetter} aria-disabled={busy}>
            {phase === 'charged' ? <Check size={16} aria-hidden="true" /> : <Heart size={15} strokeWidth={1.5} aria-hidden="true" />}
            <span>{phase === 'idle' ? 'Buka Album Kami' : phase === 'loading' ? 'Merangkai kenangan…' : phase === 'charged' ? 'Kenangan siap dibuka' : 'Selamat datang'}</span>
            <ArrowRight size={16} aria-hidden="true" />
          </button>
          <div className={styles.progressSlot} data-visible={busy} aria-hidden={!busy}>
            <OpeningProgress running={phase === 'loading'} onComplete={completeProgress} />
          </div>
          <span className={styles.hint} role="status" aria-live="polite">{status}</span>
        </div>
      </div>
      <div className={styles.bottomline}>
        <span>MOZA & KRISNA</span>
        <span>THE MEMORY COLLECTION</span>
      </div>
    </section>
  );
}
