'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Camera, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import Image from 'next/image';
import styles from './wedding-gallery.module.css';

type ShowcaseSlide = {
  id: string;
  title: string;
  subtitle: string;
  mainImage: string;
  mainPosition: string;
  printImage: string;
  printPosition: string;
  plaqueTitle: string;
  plaqueSubtitle: string;
};

const PORTFOLIO_SLIDES: ShowcaseSlide[] = [
  {
    id: 'fitrah-okta',
    title: 'Fitrah & Okta Wedding',
    subtitle: 'STUDIO CRAFT · KOMUKUNA',
    mainImage: '/komukuna-event/process/exp-quality.jpg',
    mainPosition: 'center 22%',
    printImage: '/komukuna-event/process/hasil-cetak1.jpg',
    printPosition: 'center 68%',
    plaqueTitle: '10 Detik',
    plaqueSubtitle: 'Cetak & Live Gallery',
  },
  {
    id: 'rafi-zulfa',
    title: 'Rafi & Zulfa Wedding',
    subtitle: 'BOTANICAL EDITION · KOMUKUNA',
    mainImage: '/komukuna-event/process/hasil-raw5.jpg',
    mainPosition: 'center 24%',
    printImage: '/komukuna-event/process/hasil-cetak5.jpg',
    printPosition: 'center 68%',
    plaqueTitle: 'Custom Frame',
    plaqueSubtitle: 'Sesuai Tema Acara',
  },
  {
    id: 'pambudi-atikah',
    title: 'Pambudi & Atikah Wedding',
    subtitle: 'WEDDING BOOTH · KOMUKUNA',
    mainImage: '/komukuna-event/process/hasil-raw12.jpg',
    mainPosition: 'center 20%',
    printImage: '/komukuna-event/process/hasil-cetak12.jpeg',
    printPosition: 'center 52%',
    plaqueTitle: 'HD Softfile',
    plaqueSubtitle: 'Tersimpan Real-Time',
  },
  {
    id: 'ilham-arivia',
    title: 'Ilham & Arivia Wedding',
    subtitle: 'STUDIO LIGHTING · KOMUKUNA',
    mainImage: '/komukuna-event/process/hasil-raw6.jpg',
    mainPosition: 'center 22%',
    printImage: '/komukuna-event/process/hasil-cetak6.jpg',
    printPosition: 'center 58%',
    plaqueTitle: 'Unlimited',
    plaqueSubtitle: 'Pose & Cetak Instan',
  },
  {
    id: 'tsanil-titis',
    title: 'Tsanil & Titis Wedding',
    subtitle: 'CELEBRATION · KOMUKUNA',
    mainImage: '/komukuna-event/process/hasil-raw4.JPG',
    mainPosition: 'center 22%',
    printImage: '/komukuna-event/process/hasil-cetak4.jpg',
    printPosition: 'center 68%',
    plaqueTitle: 'Booth & 360°',
    plaqueSubtitle: 'Siap untuk Acaramu',
  },
];

const AUTOPLAY_MS = 3800;

export default function PortfolioShowcase() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const total = PORTFOLIO_SLIDES.length;
  const slide = PORTFOLIO_SLIDES[index];

  const goTo = useCallback(
    (nextIndex: number) => {
      setIndex(((nextIndex % total) + total) % total);
    },
    [total],
  );

  const step = useCallback(
    (delta: number) => {
      setIndex((current) => (((current + delta) % total) + total) % total);
    },
    [total],
  );

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        setIndex((current) => (current + 1) % total);
      }
    }, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [paused, total, index]);

  return (
    <div
      className={styles.showcaseVisual}
      role="region"
      aria-roledescription="carousel"
      aria-label="Slider portofolio Komukuna Booth"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(event) => {
        setPaused(true);
        if (event.touches.length !== 1) {
          touchStartRef.current = null;
          return;
        }
        touchStartRef.current = {
          x: event.touches[0].clientX,
          y: event.touches[0].clientY,
        };
      }}
      onTouchEnd={(event) => {
        setPaused(false);
        const start = touchStartRef.current;
        touchStartRef.current = null;
        if (!start || !event.changedTouches[0]) return;
        const dx = event.changedTouches[0].clientX - start.x;
        const dy = event.changedTouches[0].clientY - start.y;
        if (Math.abs(dx) > 48 && Math.abs(dy) < 50) {
          step(dx < 0 ? 1 : -1);
        }
      }}
    >
      <div className={styles.showcaseHeader}>
        <span className={styles.showcaseLabel}>{slide.subtitle}</span>
        <span className={styles.showcaseIndex} aria-live="polite">
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
      </div>

      <div className={styles.showcaseViewport}>
        <motion.div
          className={styles.showcaseTrack}
          animate={{ transform: `translateX(-${index * 100}%)` }}
          transition={{ duration: 0.65, ease: [0.23, 1, 0.32, 1] }}
        >
          {PORTFOLIO_SLIDES.map((item, itemIndex) => (
            <div
              key={item.id}
              className={styles.showcaseSlide}
              aria-hidden={itemIndex !== index}
            >
              <div className={styles.showcaseGrid}>
                <figure className={styles.showcaseMainFrame}>
                  <Image
                    src={item.mainImage}
                    alt={`Hasil photobooth ${item.title}`}
                    fill
                    sizes="(max-width: 767px) 60vw, 320px"
                    style={{ objectPosition: item.mainPosition }}
                  />
                  <span className={styles.showcaseTag}>STUDIO LIGHTING · HD</span>
                </figure>
                <div className={styles.showcaseSideStack}>
                  <figure className={styles.showcasePrintFrame}>
                    <Image
                      src={item.printImage}
                      alt={`Hasil cetak instan ${item.title}`}
                      fill
                      sizes="(max-width: 767px) 38vw, 210px"
                      style={{ objectPosition: item.printPosition }}
                    />
                    <span className={styles.showcaseTag}>CETAK INSTAN</span>
                  </figure>
                  <div className={styles.showcasePlaque}>
                    <Sparkles size={15} strokeWidth={1.4} aria-hidden="true" />
                    <strong>{item.plaqueTitle}</strong>
                    <span>{item.plaqueSubtitle}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <div className={styles.showcaseProgressTrack} aria-hidden="true">
        <motion.span
          key={`${slide.id}-${paused ? 'paused' : 'play'}`}
          className={styles.showcaseProgressFill}
          initial={{ transform: 'scaleX(0)' }}
          animate={{ transform: paused ? 'scaleX(0)' : 'scaleX(1)' }}
          transition={paused ? { duration: 0.15 } : { duration: AUTOPLAY_MS / 1000, ease: 'linear' }}
        />
      </div>

      <div className={styles.showcaseFooter}>
        <span className={styles.showcaseCaption}>
          <Camera size={13} aria-hidden="true" />
          <span>{slide.title}</span>
        </span>
        <div className={styles.showcaseControls}>
          <div className={styles.showcaseDots} role="tablist" aria-label="Pilih portofolio">
            {PORTFOLIO_SLIDES.map((item, itemIndex) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={itemIndex === index}
                aria-label={`Lihat portofolio ${item.title}`}
                className={styles.showcaseDot}
                data-active={itemIndex === index || undefined}
                onClick={() => goTo(itemIndex)}
              />
            ))}
          </div>
          <div className={styles.showcaseNavButtons}>
            <button
              type="button"
              className={styles.showcaseNavBtn}
              onClick={() => step(-1)}
              aria-label="Portofolio sebelumnya"
            >
              <ChevronLeft size={15} aria-hidden="true" />
            </button>
            <button
              type="button"
              className={styles.showcaseNavBtn}
              onClick={() => step(1)}
              aria-label="Portofolio berikutnya"
            >
              <ChevronRight size={15} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
