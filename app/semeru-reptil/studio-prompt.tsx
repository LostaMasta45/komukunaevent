'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useDragControls, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Camera, Download, Film, Sparkles, X } from 'lucide-react';
import { SEMERU_REPTIL_EVENT } from './event-config';
import styles from './studio-prompt.module.css';

const SEEN_KEY = 'semeru-reptil:studio-prompt:v1:shown';

const PRIVILEGE_WHATSAPP_URL = `https://wa.me/${SEMERU_REPTIL_EVENT.postDownloadPrompt.whatsappNumber}?text=${encodeURIComponent(
  `Halo Komukuna Studio! Saya melihat galeri ${SEMERU_REPTIL_EVENT.title} di ${SEMERU_REPTIL_EVENT.venue} dan suka sekali dengan hasil photobooth-nya. Boleh minta katalog/pricelist untuk acara kami nanti?`,
)}`;

function MemoryMark() {
  return (
    <div className={styles.memoryMark} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/semeru-reptil/chameleon.webp" alt="" width={322} height={360} loading="lazy" decoding="async" className={styles.mascotLeft} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/semeru-reptil/gecko.webp" alt="" width={280} height={360} loading="lazy" decoding="async" className={styles.mascotCenter} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/semeru-reptil/dragon.webp" alt="" width={344} height={360} loading="lazy" decoding="async" className={styles.mascotRight} />
    </div>
  );
}

function StudioHighlights() {
  return (
    <ul className={styles.formats} aria-label="Keunggulan Komukuna Booth">
      <li>
        <Camera size={14} aria-hidden="true" />
        Photobooth Instan HD
      </li>
      <li>
        <Film size={14} aria-hidden="true" />
        Videobooth 360°
      </li>
      <li>
        <Sparkles size={14} aria-hidden="true" />
        Galeri Live Real-Time
      </li>
    </ul>
  );
}

function StudioPromptDialog({
  mobile,
  onDismiss,
  onConvert,
}: {
  mobile: boolean;
  onDismiss: () => void;
  onConvert: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const draggedRef = useRef(false);
  const controls = useDragControls();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const previousFocus =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const previousRootOverflow = document.documentElement.style.overflow;
    if (!dialog.open) dialog.showModal();
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      if (dialog.open) dialog.close();
      document.body.style.overflow = previousOverflow;
      document.documentElement.style.overflow = previousRootOverflow;
      if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true });
    };
  }, []);

  const closedTransform = reduceMotion
    ? 'none'
    : mobile
      ? 'translateY(100%)'
      : 'translateY(16px) scale(0.96)';
  const openTransform = reduceMotion
    ? 'none'
    : mobile
      ? 'translateY(0%)'
      : 'translateY(0px) scale(1)';

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby="studio-prompt-title"
      aria-describedby="studio-prompt-description"
      onCancel={(event) => {
        event.preventDefault();
        event.stopPropagation();
        onDismiss();
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          event.stopPropagation();
        }
      }}
    >
      <div className={styles.dialogLayout}>
        <motion.div
          className={styles.backdrop}
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0.12 : 0.2 }}
          onClick={onDismiss}
        />
        <motion.div
          className={styles.frame}
          initial={{ opacity: mobile && !reduceMotion ? 1 : 0, transform: closedTransform }}
          animate={{ opacity: 1, transform: openTransform }}
          exit={{
            opacity: mobile && !reduceMotion ? 1 : 0,
            transform: closedTransform,
            transition: { duration: reduceMotion ? 0.12 : 0.2 },
          }}
          transition={{
            duration: reduceMotion ? 0.12 : 0.3,
            ease: mobile ? [0.32, 0.72, 0, 1] : [0.23, 1, 0.32, 1],
          }}
        >
          <motion.div
            className={styles.panel}
            drag={mobile && !reduceMotion ? 'y' : false}
            dragControls={controls}
            dragListener={false}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.25 }}
            dragMomentum={false}
            dragTransition={{ bounceStiffness: 400, bounceDamping: 36 }}
            onDragStart={() => {
              draggedRef.current = true;
            }}
            onDragEnd={(_, info) => {
              if (info.offset.y > 80 || info.velocity.y > 600) onDismiss();
            }}
          >
            <button
              type="button"
              className={styles.dragHandle}
              aria-label="Tutup panel apresiasi"
              onPointerDown={(event) => {
                draggedRef.current = false;
                if (!reduceMotion) controls.start(event);
              }}
              onClick={(event) => {
                if (event.detail === 0 || !draggedRef.current) onDismiss();
              }}
            >
              <span />
            </button>
            <button
              ref={closeRef}
              type="button"
              className={styles.close}
              onClick={onDismiss}
              aria-label="Tutup apresiasi"
            >
              <X size={20} strokeWidth={1.6} />
            </button>

            <div className={styles.panelScroll}>
              <div className={styles.cover}>
                <span className={styles.coverLabel}>TERSIMPAN · SEMERU REPTIL LAND</span>
                <MemoryMark />
                <span className={styles.coverNames}>{SEMERU_REPTIL_EVENT.title}</span>
              </div>

              <div className={styles.panelContent}>
                <span className={styles.eyebrow}>KOMUKUNA BOOTH · PHOTOBOOTH &amp; 360°</span>
                <h2 id="studio-prompt-title">
                  Momen serumu <em>tersimpan!</em>
                </h2>
                <p id="studio-prompt-description">
                  Punya rencana event komunitas, ulang tahun, festival, atau pernikahan? Simpan
                  kontak Komukuna Booth untuk penawaran terbaik acara berikutnya.
                </p>
                <StudioHighlights />
                <a
                  className={styles.cta}
                  href={PRIVILEGE_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onConvert}
                >
                  Simpan Akses &amp; Cek Paket
                  <ArrowUpRight size={18} aria-hidden="true" />
                  <span className={styles.srOnly}> via WhatsApp di tab baru</span>
                </a>
                <div className={styles.secondaryRow}>
                  <a
                    className={styles.contactLink}
                    href="/komukuna-studio.vcf"
                    download="Komukuna-Studio.vcf"
                    onClick={onConvert}
                  >
                    <Download size={13} aria-hidden="true" />
                    Simpan kontak (.vcf)
                  </a>
                  <span className={styles.rowDivider} aria-hidden="true">
                    ·
                  </span>
                  <button type="button" className={styles.later} onClick={onDismiss}>
                    Nanti saja
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </dialog>
  );
}

export default function StudioPrompt({
  triggerCount,
  blocked,
}: {
  triggerCount: number;
  blocked: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [visible, setVisible] = useState(true);
  const [previewForce, setPreviewForce] = useState(false);
  const fallbackSeenRef = useRef(false);

  const hasSeen = useCallback(() => {
    try {
      return window.sessionStorage.getItem(SEEN_KEY) === '1';
    } catch {
      return fallbackSeenRef.current;
    }
  }, []);

  const markSeen = useCallback(() => {
    fallbackSeenRef.current = true;
    try {
      window.sessionStorage.setItem(SEEN_KEY, '1');
    } catch {
      /* Ignore storage restrictions. */
    }
  }, []);

  const dismiss = useCallback(() => {
    setOpen(false);
    setPreviewForce(false);
  }, []);

  const convert = useCallback(() => {
    markSeen();
    setOpen(false);
    setPreviewForce(false);
  }, [markSeen]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('preview-prompt') === '1') setPreviewForce(true);
    const media = window.matchMedia('(max-width: 767px)');
    const updateMobile = () => setMobile(media.matches);
    const updateVisibility = () => setVisible(document.visibilityState === 'visible');
    updateMobile();
    updateVisibility();
    media.addEventListener('change', updateMobile);
    document.addEventListener('visibilitychange', updateVisibility);
    return () => {
      media.removeEventListener('change', updateMobile);
      document.removeEventListener('visibilitychange', updateVisibility);
    };
  }, []);

  useEffect(() => {
    if (blocked) setOpen(false);
  }, [blocked]);

  useEffect(() => {
    if (blocked || !visible) return;
    if (previewForce) {
      const timer = window.setTimeout(() => setOpen(true), 300);
      return () => window.clearTimeout(timer);
    }
    if (triggerCount === 0 || hasSeen()) return;
    const timer = window.setTimeout(() => {
      if (hasSeen() || document.visibilityState !== 'visible') return;
      markSeen();
      setOpen(true);
    }, 900);
    return () => window.clearTimeout(timer);
  }, [triggerCount, blocked, visible, previewForce, hasSeen, markSeen]);

  return (
    <AnimatePresence>
      {open && !blocked && (
        <StudioPromptDialog
          key="studio-prompt-dialog"
          mobile={mobile}
          onDismiss={dismiss}
          onConvert={convert}
        />
      )}
    </AnimatePresence>
  );
}
