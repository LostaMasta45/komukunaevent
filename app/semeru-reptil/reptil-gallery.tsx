'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Bookmark,
  Calendar,
  Camera,
  Check,
  Clock,
  Copy,
  Download,
  Film,
  House,
  MapPin,
  Maximize2,
  MessageCircle,
  Minimize2,
  Moon,
  Share2,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import Link from 'next/link';
import BrandFavicon from '@/components/branding/BrandFavicon';
import BrandLogo from '@/components/branding/BrandLogo';
import type { BoothKind } from './album-config';
import {
  getCachedBoothEntry,
  subscribeBoothUpdates,
  syncBoothAlbum,
} from './album-client-store';
import { SEMERU_REPTIL_EVENT } from './event-config';
import NativeAlbum, { type AlbumActivity } from './native-album';
import PortfolioShowcase from './portfolio-showcase';
import ReptilWelcome from './reptil-welcome';
import StudioPrompt from './studio-prompt';
import styles from './reptil-gallery.module.css';

const STUDIO_PATH = '/';
const INACTIVE_BOOTH_POLL_MS = 12000;

function ThemeToggle({ dark, onToggle }: { dark: boolean; onToggle: () => void }) {
  const label = dark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap';
  return (
    <button
      type="button"
      className={styles.themeToggle}
      onClick={onToggle}
      aria-label={label}
      title={label}
    >
      {dark ? (
        <Sun size={18} strokeWidth={1.6} aria-hidden="true" />
      ) : (
        <Moon size={18} strokeWidth={1.6} aria-hidden="true" />
      )}
    </button>
  );
}

const BOOKING_URL = `https://wa.me/${SEMERU_REPTIL_EVENT.postDownloadPrompt.whatsappNumber}?text=${encodeURIComponent(
  `Halo Komukuna Studio! Saya melihat galeri ${SEMERU_REPTIL_EVENT.title} di ${SEMERU_REPTIL_EVENT.venue} dan tertarik booking photobooth atau videobooth 360° untuk acara kami. Boleh minta pilihan paket dan ketersediaan jadwal?`,
)}`;

export default function ReptilGallery({
  initialBooth = 'photobooth',
  hasExplicitTab = false,
}: {
  initialBooth?: BoothKind;
  hasExplicitTab?: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const [colorMode, setColorMode] = useState<'light' | 'dark'>('dark');
  const darkMode = colorMode === 'dark';
  const [activeBooth, setActiveBooth] = useState<BoothKind>(initialBooth);
  const [counts, setCounts] = useState<Partial<Record<BoothKind, number>>>(() => ({
    photobooth: getCachedBoothEntry('photobooth')?.album.photos.length,
    videobooth: getCachedBoothEntry('videobooth')?.album.photos.length,
  }));
  const [newBoothCounts, setNewBoothCounts] = useState<Partial<Record<BoothKind, number>>>({});
  const [welcomeOpen, setWelcomeOpen] = useState(true);
  const [albumRevealing, setAlbumRevealing] = useState(false);

  const heroTitleRef = useRef<HTMLHeadingElement>(null);
  const galleryRef = useRef<HTMLElement>(null);
  const shareInputRef = useRef<HTMLInputElement>(null);
  const dialogTriggerRef = useRef<HTMLElement | null>(null);
  const activeBoothRef = useRef<BoothKind>(activeBooth);
  activeBoothRef.current = activeBooth;

  const [canFullscreen, setCanFullscreen] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [savingStudio, setSavingStudio] = useState(false);
  const [shareTarget, setShareTarget] = useState<'all' | BoothKind>('all');
  const [shareUrl, setShareUrl] = useState('');
  const [copied, setCopied] = useState(false);
  const [notice, setNotice] = useState('');
  const [activeSection, setActiveSection] = useState<'beranda' | 'galeri' | null>('beranda');
  const [downloadCount, setDownloadCount] = useState(0);
  const [albumActivity, setAlbumActivity] = useState<AlbumActivity>({
    previewOpen: false,
    downloading: false,
  });

  const handleDownloadReady = useCallback(() => setDownloadCount((count) => count + 1), []);
  const handleAlbumInteraction = useCallback((activity: AlbumActivity) => {
    setAlbumActivity(activity);
  }, []);
  const handleCountChange = useCallback((booth: BoothKind, count: number) => {
    setCounts((prev) => (prev[booth] === count ? prev : { ...prev, [booth]: count }));
  }, []);

  // Preload BOTH Photobooth & Videobooth 360° immediately on mount while Welcome plays
  useEffect(() => {
    const booths: BoothKind[] = ['photobooth', 'videobooth'];
    const unsubs = booths.map((booth) =>
      subscribeBoothUpdates(booth, (event) => {
        setCounts((prev) =>
          prev[booth] === event.album.photos.length
            ? prev
            : { ...prev, [booth]: event.album.photos.length },
        );
        if (!event.isInitial && event.addedIds.length > 0 && activeBoothRef.current !== booth) {
          setNewBoothCounts((prev) => ({
            ...prev,
            [booth]: (prev[booth] ?? 0) + event.addedIds.length,
          }));
        }
      }),
    );

    for (const booth of booths) {
      void syncBoothAlbum(booth, { warmFirst: 6 })
        .then((res) => {
          setCounts((prev) =>
            prev[booth] === res.album.photos.length
              ? prev
              : { ...prev, [booth]: res.album.photos.length },
          );
        })
        .catch(() => {
          /* Active NativeAlbum handles visible errors cleanly. */
        });
    }

    return () => {
      for (const unsub of unsubs) unsub();
    };
  }, []);

  // Gently sync inactive booth in the background using ETag / 304
  useEffect(() => {
    const otherBooth: BoothKind = activeBooth === 'photobooth' ? 'videobooth' : 'photobooth';
    const syncOther = () => {
      if (document.visibilityState !== 'visible') return;
      void syncBoothAlbum(otherBooth).catch(() => {
        /* Ignore background badge refresh errors. */
      });
    };

    const timer = window.setInterval(syncOther, INACTIVE_BOOTH_POLL_MS);
    window.addEventListener('online', syncOther);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('online', syncOther);
    };
  }, [activeBooth]);

  useEffect(() => {
    const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    const previous = meta?.content;
    if (meta) meta.content = darkMode ? '#07160E' : '#F6FBF2';
    return () => {
      if (meta && previous !== undefined) meta.content = previous;
    };
  }, [darkMode]);

  function toggleColorMode() {
    setColorMode((current) => (current === 'dark' ? 'light' : 'dark'));
  }

  useEffect(() => {
    if (!welcomeOpen) return;
    const previousOverflow = document.body.style.overflow;
    const previousRootOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
      document.documentElement.style.overflow = previousRootOverflow;
    };
  }, [welcomeOpen]);

  const selectBooth = useCallback((nextBooth: BoothKind, shouldScroll = false) => {
    setActiveBooth(nextBooth);
    setNewBoothCounts((prev) => (prev[nextBooth] ? { ...prev, [nextBooth]: 0 } : prev));
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('tab', nextBooth);
      window.history.replaceState(window.history.state, '', url.toString());
    } catch {
      /* Ignore history restrictions. */
    }
    if (shouldScroll) {
      galleryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      galleryRef.current?.focus({ preventScroll: true });
    }
  }, []);

  const revealAlbum = useCallback(() => setAlbumRevealing(true), []);

  const enterAlbum = useCallback(() => {
    setWelcomeOpen(false);
    window.requestAnimationFrame(() => {
      if (hasExplicitTab) {
        galleryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        galleryRef.current?.focus({ preventScroll: true });
      } else {
        heroTitleRef.current?.focus({ preventScroll: true });
      }
    });
  }, [hasExplicitTab]);

  useEffect(() => {
    const gallery = galleryRef.current;
    const hero = heroTitleRef.current?.closest('section');
    if (!gallery || !hero) return;
    let heroVisible = true;
    let galleryVisible = false;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === gallery) galleryVisible = entry.isIntersecting;
          if (entry.target === hero) heroVisible = entry.isIntersecting;
        }
        setActiveSection(galleryVisible ? 'galeri' : heroVisible ? 'beranda' : null);
      },
      { rootMargin: '-15% 0px -35% 0px' },
    );
    observer.observe(gallery);
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    setCanFullscreen(Boolean(document.fullscreenEnabled));
    const update = () => setFullscreen(document.fullscreenElement === galleryRef.current);
    document.addEventListener('fullscreenchange', update);
    return () => document.removeEventListener('fullscreenchange', update);
  }, []);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(''), 5000);
    return () => window.clearTimeout(timer);
  }, [notice]);

  useEffect(() => {
    if (!shareOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    shareInputRef.current?.focus();
    shareInputRef.current?.select();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setShareOpen(false);
      if (event.key === 'Tab') {
        const elements = document.querySelectorAll<HTMLElement>(
          '[data-share-dialog] button, [data-share-dialog] input, [data-share-dialog] a[href]',
        );
        const first = elements[0];
        const last = elements[elements.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
      dialogTriggerRef.current?.focus();
    };
  }, [shareOpen]);

  const buildShareUrl = useCallback((target: 'all' | BoothKind) => {
    const base = new URL('/semeru-reptil', window.location.origin);
    if (target !== 'all') base.searchParams.set('tab', target);
    return base.href;
  }, []);

  async function shareAlbum() {
    dialogTriggerRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setSavingStudio(false);
    const mainUrl = buildShareUrl('all');
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${SEMERU_REPTIL_EVENT.title} — ${SEMERU_REPTIL_EVENT.venue}`,
          text: `Galeri Photobooth & Videobooth 360° ${SEMERU_REPTIL_EVENT.title} di ${SEMERU_REPTIL_EVENT.venue}, ${SEMERU_REPTIL_EVENT.location} (${SEMERU_REPTIL_EVENT.dateLabel}). Liburan ke Pasar Semeru saja!`,
          url: mainUrl,
        });
        return;
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') return;
      }
    }
    setShareTarget('all');
    setShareUrl(mainUrl);
    setCopied(false);
    setShareOpen(true);
  }

  function changeShareTarget(target: 'all' | BoothKind) {
    setShareTarget(target);
    setShareUrl(buildShareUrl(target));
    setCopied(false);
  }

  function saveStudio() {
    dialogTriggerRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setSavingStudio(true);
    setShareUrl(new URL(STUDIO_PATH, window.location.origin).href);
    setCopied(false);
    setShareOpen(true);
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
    } catch {
      shareInputRef.current?.focus();
      shareInputRef.current?.select();
      setNotice('Pilih dan salin tautan di kolom bagikan.');
    }
  }

  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await galleryRef.current?.requestFullscreen();
    } catch {
      setNotice('Layar penuh tidak tersedia. Kamu tetap bisa melihat dan mengunduh koleksi di sini.');
    }
  }

  const tabs: { id: BoothKind; label: string; icon: 'photo' | 'video' }[] = [
    { id: 'photobooth', label: 'Photobooth', icon: 'photo' },
    { id: 'videobooth', label: 'Videobooth 360°', icon: 'video' },
  ];

  return (
    <div
      className={styles.page}
      data-gallery-theme="semeru-reptil"
      data-color-mode={colorMode}
      id="album-top"
    >
      <BrandFavicon mode={colorMode} />

      {welcomeOpen && (
        <ReptilWelcome
          onEnter={enterAlbum}
          onReveal={revealAlbum}
          colorMode={colorMode}
          themeControl={<ThemeToggle dark={darkMode} onToggle={toggleColorMode} />}
          targetBooth={hasExplicitTab ? initialBooth : null}
        />
      )}

      <div
        className={styles.albumContent}
        data-visible={!welcomeOpen || albumRevealing}
        inert={welcomeOpen}
        aria-hidden={welcomeOpen || undefined}
      >
        <a className={styles.skipLink} href="#galeri">
          Langsung ke galeri foto &amp; video
        </a>

        <header className={styles.header}>
          <Link href="/" className={styles.brand} aria-label="Komukuna Event, beranda">
            <BrandLogo
              surface={darkMode ? 'dark' : 'light'}
              className={styles.headerLogo}
              sizes="96px"
            />
          </Link>
          <span className={styles.headerNote}>
            {SEMERU_REPTIL_EVENT.dateShort} · PASAR SEMERU MOJOKERTO
          </span>
          <div className={styles.headerActions}>
            <ThemeToggle dark={darkMode} onToggle={toggleColorMode} />
            <button type="button" className={styles.shareButton} onClick={shareAlbum}>
              <Share2 size={15} />
              <span>Bagikan galeri</span>
            </button>
          </div>
        </header>

        <main>
          <section id="beranda" className={styles.hero} aria-labelledby="event-title">
            {(!welcomeOpen || albumRevealing) && (
              <div className={styles.heroCreaturesDesktop} aria-hidden="true">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/semeru-reptil/iguana.webp"
                  alt=""
                  width={341}
                  height={360}
                  loading="lazy"
                  fetchPriority="low"
                  className={`${styles.heroPet} ${styles.heroPetTL}`}
                  decoding="async"
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/semeru-reptil/albino-python.webp"
                  alt=""
                  width={360}
                  height={329}
                  loading="lazy"
                  fetchPriority="low"
                  className={`${styles.heroPet} ${styles.heroPetTR}`}
                  decoding="async"
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/semeru-reptil/tortoise.webp"
                  alt=""
                  width={360}
                  height={295}
                  loading="lazy"
                  fetchPriority="low"
                  className={`${styles.heroPet} ${styles.heroPetBL}`}
                  decoding="async"
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/semeru-reptil/treefrog.webp"
                  alt=""
                  width={358}
                  height={360}
                  loading="lazy"
                  fetchPriority="low"
                  className={`${styles.heroPet} ${styles.heroPetBR}`}
                  decoding="async"
                />
              </div>
            )}

            <div className={styles.heroContent}>
              {(!welcomeOpen || albumRevealing) && (
                <div className={styles.heroCreaturesMobile} aria-hidden="true">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/semeru-reptil/iguana.webp" alt="" width={341} height={360} loading="lazy" decoding="async" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/semeru-reptil/tortoise.webp" alt="" width={360} height={295} loading="lazy" decoding="async" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/semeru-reptil/treefrog.webp" alt="" width={358} height={360} loading="lazy" decoding="async" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/semeru-reptil/albino-python.webp" alt="" width={360} height={329} loading="lazy" decoding="async" />
                </div>
              )}

              <div className={styles.eyebrow}>
                <span />
                PASAR SEMERU REPTIL LAND × KOMUKUNA STUDIO
                <span />
              </div>

              <h1 id="event-title" className={styles.eventTitle} ref={heroTitleRef} tabIndex={-1}>
                {SEMERU_REPTIL_EVENT.title}
              </h1>

              <p className={styles.heroTagline}>{SEMERU_REPTIL_EVENT.tagline}</p>

              <div className={styles.eventBadge}>
                <span>
                  <Calendar size={14} aria-hidden="true" />
                  <time dateTime={SEMERU_REPTIL_EVENT.dateStart}>
                    {SEMERU_REPTIL_EVENT.dateLabel}
                  </time>
                </span>
                <span className={styles.badgeSep} aria-hidden="true">
                  ·
                </span>
                <span>
                  <Clock size={14} aria-hidden="true" />
                  {SEMERU_REPTIL_EVENT.timeLabel}
                </span>
                <span className={styles.badgeSep} aria-hidden="true">
                  ·
                </span>
                <span>
                  <MapPin size={14} aria-hidden="true" />
                  Pasar Semeru, {SEMERU_REPTIL_EVENT.location}
                </span>
              </div>

              <p className={styles.heroCaption}>
                Satu tautan untuk seluruh momen liburan—pilih koleksi Photobooth atau Videobooth
                360° dan simpan kenangan terbaikmu di Semeru Reptil Land.
              </p>

              <div className={styles.heroCtaGroup}>
                <button
                  type="button"
                  className={styles.primaryButton}
                  onClick={() => selectBooth('photobooth', true)}
                >
                  <Camera size={16} aria-hidden="true" />
                  Lihat Photobooth
                </button>
                <button
                  type="button"
                  className={styles.secondaryHeroButton}
                  onClick={() => selectBooth('videobooth', true)}
                >
                  <Film size={16} aria-hidden="true" />
                  Lihat Videobooth 360°
                </button>
              </div>

              <div className={styles.heroMetaFooter}>
                <Link href={STUDIO_PATH} className={styles.heroStudioLink}>
                  Diabadikan oleh Komukuna Booth.
                  <span>
                    Kenalan, yuk
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </span>
                </Link>
              </div>
            </div>
          </section>

          <div className={styles.content}>
            <div className={styles.sectionRule} aria-hidden="true" />

            <section
              id="galeri"
              className={styles.gallerySection}
              aria-labelledby="gallery-title"
              ref={galleryRef}
              tabIndex={-1}
            >
              <div className={styles.galleryHeading}>
                <div>
                  <span className={styles.sectionEyebrow}>PHOTOBOOTH &amp; VIDEOBOOTH 360°</span>
                  <h2 id="gallery-title">
                    {activeBooth === 'videobooth' ? (
                      <>
                        Putar <em>momen 360°-mu.</em>
                      </>
                    ) : (
                      <>
                        Temukan <em>momen liburanmu.</em>
                      </>
                    )}
                  </h2>
                  <p>
                    {activeBooth === 'videobooth'
                      ? 'Pilih video keseruanmu, putar pratinjau HD, lalu unduh langsung dalam format MP4.'
                      : 'Pilih sesi fotomu, lihat foto berframe, foto mentah & GIF, lalu unduh dengan mudah.'}
                  </p>
                </div>
                <div className={styles.galleryActions}>
                  {canFullscreen && (
                    <button
                      type="button"
                      onClick={toggleFullscreen}
                      className={styles.iconButton}
                      aria-label={
                        fullscreen ? 'Keluar layar penuh' : 'Tampilkan galeri layar penuh'
                      }
                      title={fullscreen ? 'Keluar layar penuh' : 'Layar penuh'}
                    >
                      {fullscreen ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
                    </button>
                  )}
                </div>
              </div>

              {/* Dual-Booth Segmented Switcher (identical UX to Raudhatul Qur'an) */}
              <div className={styles.boothTabs} role="tablist" aria-label="Pilih jenis booth">
                {tabs.map((tab) => {
                  const isActive = activeBooth === tab.id;
                  const unreadNew = newBoothCounts[tab.id] ?? 0;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      id={`tab-${tab.id}`}
                      aria-selected={isActive}
                      aria-controls="panel-gallery"
                      className={styles.boothTab}
                      data-active={isActive || undefined}
                      onClick={() => selectBooth(tab.id)}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="semeru-booth-pill"
                          className={styles.boothTabIndicator}
                          transition={
                            reduceMotion
                              ? { duration: 0.12 }
                              : { type: 'spring', duration: 0.42, bounce: 0.12 }
                          }
                          aria-hidden="true"
                        />
                      )}
                      <span className={styles.boothTabLabel}>
                        {tab.icon === 'photo' ? (
                          <Camera size={16} aria-hidden="true" />
                        ) : (
                          <Film size={16} aria-hidden="true" />
                        )}
                        <span>{tab.label}</span>
                        {counts[tab.id] !== undefined && (
                          <span className={styles.boothCount}>{counts[tab.id]}</span>
                        )}
                        {unreadNew > 0 && !isActive && (
                          <span className={styles.boothNewBadge}>+{unreadNew}</span>
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div
                id="panel-gallery"
                role="tabpanel"
                aria-labelledby={
                  activeBooth === 'videobooth' ? 'tab-videobooth' : 'tab-photobooth'
                }
              >
                {(!welcomeOpen || albumRevealing) && (
                  <NativeAlbum
                    booth={activeBooth}
                    onCountChange={handleCountChange}
                    onDownloadReady={handleDownloadReady}
                    onInteractionChange={handleAlbumInteraction}
                  />
                )}
              </div>
            </section>

            <aside className={styles.discoveryCard} aria-labelledby="discovery-title">
              {(!welcomeOpen || albumRevealing) && <PortfolioShowcase />}
              <div className={styles.discoveryStory}>
                <span className={styles.sectionEyebrow}>
                  DI BALIK SETIAP MOMEN · KOMUKUNA BOOTH
                </span>
                <h2 id="discovery-title">
                  Bikin event &amp; festivalmu,
                  <br />
                  <em>makin ramai &amp; berkesan.</em>
                </h2>
                <p>
                  Photobooth studio lighting cetak 10 detik dan Videobooth 360° HD dengan galeri
                  digital real-time—dirancang khusus menyatu dengan tema acaramu.
                </p>
                <ul className={styles.showcaseSpecs} aria-label="Keunggulan Komukuna Booth">
                  <li>Cetak Instan 10 Detik</li>
                  <li>Videobooth 360° HD</li>
                  <li>Custom Tema &amp; Frame</li>
                </ul>
                <div className={styles.discoveryLinks}>
                  <Link href="/portofolio" className={styles.discoveryPortfolio}>
                    <Camera size={20} strokeWidth={1.6} aria-hidden="true" />
                    <span>
                      <strong>Lihat portofolio acara</strong>
                      <small>Festival, bazar, sekolah, wisuda &amp; event korporat.</small>
                    </span>
                    <ArrowUpRight size={19} aria-hidden="true" />
                  </Link>
                  <Link href={STUDIO_PATH} className={styles.discoveryHome}>
                    <Sparkles size={20} strokeWidth={1.6} aria-hidden="true" />
                    <span>
                      <strong>Jelajahi pilihan booth</strong>
                      <small>Photobooth &amp; videobooth 360° sesuai konsep acara.</small>
                    </span>
                    <ArrowUpRight size={19} aria-hidden="true" />
                  </Link>
                </div>
                <span className={styles.discoverySignoff}>
                  Acara berikutnya, giliran momen spesialmu.
                </span>
              </div>
            </aside>

            <section className={styles.guide} aria-label="Cara menyimpan foto dan video">
              <div className={styles.guideIntro}>
                <span className={styles.sectionEyebrow}>CARA SIMPAN KENANGAN</span>
                <h2>
                  Satu tautan,
                  <br />
                  <em>lengkap foto &amp; video.</em>
                </h2>
              </div>
              <ol className={styles.steps}>
                <li>
                  <span className={styles.stepNumber}>01</span>
                  <div>
                    <h3>Pilih tab Photobooth atau Videobooth</h3>
                    <p>Beralih kapan saja antara koleksi sesi foto dan rekaman video 360°.</p>
                  </div>
                </li>
                <li>
                  <span className={styles.stepNumber}>02</span>
                  <div>
                    <h3>Buka &amp; simpan kualitas asli</h3>
                    <p>Unduh foto berframe, foto mentah, atau video MP4 HD langsung ke galeri HP.</p>
                  </div>
                </li>
                <li>
                  <span className={styles.stepNumber}>03</span>
                  <div>
                    <h3>Bagikan keseruan liburanmu</h3>
                    <p>
                      Kirim satu tautan ini ke keluarga &amp; teman agar semua mudah menemukan
                      momennya.
                    </p>
                  </div>
                </li>
              </ol>
            </section>

            <div className={styles.closing}>
              {(!welcomeOpen || albumRevealing) && (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src="/semeru-reptil/python.webp"
                  alt=""
                  width={360}
                  height={313}
                  aria-hidden="true"
                  className={styles.closingMascot}
                  loading="lazy"
                  decoding="async"
                />
              )}
              <p>
                Liburan seru bareng keluarga,
                <br />
                <em>Ke Pasar Semeru Saja!</em>
              </p>
              <span>
                {SEMERU_REPTIL_EVENT.title.toUpperCase()} · {SEMERU_REPTIL_EVENT.dateShort}
              </span>
            </div>

            <section className={styles.studioCard} aria-labelledby="studio-title">
              <div className={styles.studioStory}>
                <span className={styles.sectionEyebrow}>
                  <Sparkles size={13} aria-hidden="true" /> KOMUKUNA STUDIO · MOJOKERTO &amp; JATIM
                </span>
                <h2 id="studio-title">
                  Acara spesialmu,
                  <br />
                  <em>kami abadikan.</em>
                </h2>
                <p>
                  Photobooth dan Videobooth 360° untuk festival, bazar, gathering komunitas,
                  pernikahan, wisuda, dan acara instansi. Konsultasikan tema &amp; paket terbaikmu.
                </p>
                <Link href={STUDIO_PATH} className={styles.studioHome}>
                  Lihat pilihan untuk acaramu
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </div>
              <div className={styles.studioActions}>
                <span className={styles.studioPrompt}>Punya rencana acara?</span>
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.primaryButton}
                >
                  <MessageCircle size={17} aria-hidden="true" />
                  Tanya paket &amp; jadwal
                  <ArrowUpRight size={15} aria-hidden="true" />
                  <span className={styles.srOnly}> via WhatsApp di tab baru</span>
                </a>
                <p className={styles.bookingNote}>Konsultasikan acaramu lewat WhatsApp.</p>
                <button
                  type="button"
                  className={styles.saveStudioButton}
                  onClick={saveStudio}
                  aria-haspopup="dialog"
                >
                  <Bookmark size={15} aria-hidden="true" />
                  Simpan kontak studio
                </button>
                <span className={styles.saveHint}>Simpan kontak untuk rencana berikutnya.</span>
              </div>
            </section>
          </div>
        </main>

        <footer className={styles.footer}>
          <span>
            {SEMERU_REPTIL_EVENT.title}
            <span aria-hidden="true">·</span>
            {SEMERU_REPTIL_EVENT.dateLabel}
            <span aria-hidden="true">·</span>
            Pasar Semeru, {SEMERU_REPTIL_EVENT.location}
          </span>
          <Link
            href="/"
            className={styles.footerBrand}
            aria-label="Diabadikan oleh Komukuna Studio, kunjungi beranda"
          >
            <span>Diabadikan oleh</span>
            <BrandLogo
              surface={darkMode ? 'dark' : 'light'}
              className={styles.footerLogo}
              sizes="88px"
            />
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </footer>

        <nav className={styles.mobileNav} aria-label="Navigasi cepat galeri Semeru Reptil Land">
          <a
            href="#beranda"
            className={styles.dockItem}
            data-active={activeSection === 'beranda' || undefined}
            aria-current={activeSection === 'beranda' ? 'location' : undefined}
            onClick={() => heroTitleRef.current?.focus({ preventScroll: true })}
          >
            <span className={styles.dockIcon}>
              <Sparkles size={20} strokeWidth={1.7} aria-hidden="true" />
            </span>
            <span>Beranda</span>
          </a>
          <button
            type="button"
            className={styles.dockItem}
            data-active={
              (activeSection === 'galeri' && activeBooth === 'photobooth') || undefined
            }
            onClick={() => selectBooth('photobooth', true)}
          >
            <span className={styles.dockIcon}>
              <Camera size={20} strokeWidth={1.7} aria-hidden="true" />
            </span>
            <span>Foto</span>
          </button>
          <button
            type="button"
            className={styles.dockItem}
            data-active={
              (activeSection === 'galeri' && activeBooth === 'videobooth') || undefined
            }
            onClick={() => selectBooth('videobooth', true)}
          >
            <span className={styles.dockIcon}>
              <Film size={20} strokeWidth={1.7} aria-hidden="true" />
            </span>
            <span>Video</span>
          </button>
          <Link
            href={STUDIO_PATH}
            prefetch={false}
            className={`${styles.dockItem} ${styles.dockStudio}`}
            aria-label="Komukuna, buka beranda Komukuna Booth"
          >
            <span className={styles.dockIcon}>
              <House size={20} strokeWidth={1.7} aria-hidden="true" />
            </span>
            <span>Komukuna</span>
          </Link>
          <button
            type="button"
            className={styles.dockItem}
            onClick={shareAlbum}
            aria-label="Bagikan galeri Semeru Reptil Land"
            aria-expanded={shareOpen && !savingStudio}
          >
            <span className={styles.dockIcon}>
              <Share2 size={20} strokeWidth={1.7} aria-hidden="true" />
            </span>
            <span>Bagikan</span>
          </button>
        </nav>

        {SEMERU_REPTIL_EVENT.postDownloadPrompt.enabled && (
          <StudioPrompt
            triggerCount={downloadCount}
            blocked={welcomeOpen || shareOpen || albumActivity.downloading}
          />
        )}

        {shareOpen && (
          <div
            className={styles.modalBackdrop}
            onClick={(event) => {
              if (event.target === event.currentTarget) setShareOpen(false);
            }}
          >
            <div
              className={styles.shareDialog}
              role="dialog"
              aria-modal="true"
              aria-labelledby="share-title"
              aria-describedby="share-description"
              data-share-dialog
            >
              <button
                className={styles.closeButton}
                type="button"
                onClick={() => setShareOpen(false)}
                aria-label={savingStudio ? 'Tutup simpan studio' : 'Tutup bagikan galeri'}
              >
                <X size={20} />
              </button>
              {savingStudio ? <Bookmark size={24} /> : <Share2 size={24} />}
              <h2 id="share-title">
                {savingStudio ? 'Simpan dulu. Rencanakan nanti.' : 'Bagikan galeri Semeru Reptil!'}
              </h2>
              <p id="share-description">
                {savingStudio
                  ? 'Salin tautan atau simpan kontak Komukuna Studio untuk acaramu berikutnya.'
                  : 'Kirim tautan utama untuk akses Photobooth & Videobooth, atau pilih tautan khusus per booth untuk QR.'}
              </p>

              {!savingStudio && (
                <div className={styles.sharePresets} role="group" aria-label="Pilih tautan yang dibagikan">
                  {(
                    [
                      { id: 'all', label: 'Utama (Semua)' },
                      { id: 'photobooth', label: 'QR Photobooth' },
                      { id: 'videobooth', label: 'QR Videobooth' },
                    ] as const
                  ).map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      aria-pressed={shareTarget === preset.id}
                      onClick={() => changeShareTarget(preset.id)}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              )}

              <label htmlFor="share-link">
                {savingStudio ? 'Tautan Komukuna Studio' : 'Tautan galeri'}
              </label>
              <input
                id="share-link"
                ref={shareInputRef}
                value={shareUrl}
                readOnly
                onFocus={(event) => event.currentTarget.select()}
              />
              <button type="button" className={styles.primaryButton} onClick={copyLink}>
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? 'Tautan tersalin' : 'Salin tautan'}
              </button>

              {savingStudio && (
                <>
                  <a
                    href="/komukuna-studio.vcf"
                    download="Komukuna-Studio.vcf"
                    className={styles.contactDownload}
                  >
                    <Download size={16} aria-hidden="true" />
                    Unduh kontak studio (.vcf)
                  </a>
                  <p className={styles.contactHelp}>
                    Buka file .vcf yang diunduh, lalu pilih simpan atau impor kontak di perangkatmu.
                  </p>
                </>
              )}
              <span className={styles.srOnly} role="status">
                {copied ? 'Tautan berhasil disalin.' : ''}
              </span>
            </div>
          </div>
        )}

        <div className={notice ? styles.toast : styles.srOnly} role="status">
          {notice}
        </div>
      </div>
    </div>
  );
}
