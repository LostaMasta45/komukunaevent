'use client';

import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import {
  ArrowUp,
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  Film,
  Images,
  LoaderCircle,
  Play,
  RefreshCw,
  X,
} from 'lucide-react';
import {
  ALBUM_URLS,
  getAlbumEmbedUrl,
  type AlbumData,
  type BoothKind,
  type SessionMedia,
} from './album-config';
import {
  getCachedBoothEntry,
  subscribeBoothUpdates,
  syncBoothAlbum,
} from './album-client-store';
import { SEMERU_REPTIL_EVENT } from './event-config';
import { fetchMediaBlobDirect, type DownloadByteProgress } from '@/lib/direct-download';
import MediaPreview from './media-preview';
import styles from './native-album.module.css';

const ACTIVE_POLL_MS = 15000;
const NEW_CARD_HIGHLIGHT_MS = 18000;
let previewHistoryTokenCounter = 0;

function triggerBlobDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 60000);
}

function formatFileSize(bytes?: number): string {
  if (!bytes || bytes <= 0) return '';
  const mb = bytes / (1024 * 1024);
  return mb >= 1 ? `${mb.toFixed(1)} MB` : `${Math.round(bytes / 1024)} KB`;
}

export type AlbumActivity = { previewOpen: boolean; downloading: boolean };

type NativeAlbumProps = {
  booth: BoothKind;
  onCountChange?: (booth: BoothKind, count: number) => void;
  onDownloadReady?: () => void;
  onInteractionChange?: (activity: AlbumActivity) => void;
};

function ConnectedAlbum({
  booth,
  onCountChange,
  onDownloadReady,
  onInteractionChange,
}: NativeAlbumProps) {
  const isVideoBooth = booth === 'videobooth';
  const [album, setAlbum] = useState<AlbumData | null>(
    () => getCachedBoothEntry(booth)?.album ?? null,
  );
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [newIds, setNewIds] = useState<string[]>([]);
  const [newArrivalCount, setNewArrivalCount] = useState(0);
  const [columns, setColumns] = useState<3 | 4>(3);
  const [limit, setLimit] = useState(36);
  const [selected, setSelected] = useState<number | null>(null);
  const [mediaIndex, setMediaIndex] = useState(0);
  const [mediaSize, setMediaSize] = useState<{ id: string; ratio: number } | null>(null);
  const [downloading, setDownloading] = useState<'file' | 'session' | null>(null);
  const [downloadProgress, setDownloadProgress] = useState<{ current: number; total: number } | null>(
    null,
  );
  const [byteProgress, setByteProgress] = useState<DownloadByteProgress | null>(null);
  const [downloadSaved, setDownloadSaved] = useState<'file' | 'session' | null>(null);
  const [downloadError, setDownloadError] = useState('');
  const savedTimerRef = useRef<number | null>(null);
  const cachedSingleRef = useRef<{ id: string; blob: Blob; filename: string } | null>(null);

  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const touchRef = useRef<{ x: number; y: number } | null>(null);
  const downloadController = useRef<AbortController | null>(null);
  const highlightTimerRef = useRef<number | null>(null);
  const historyTokenRef = useRef<number | null>(null);
  const closeFallbackTimerRef = useRef<number | null>(null);
  const selectedRef = useRef<number | null>(selected);
  selectedRef.current = selected;
  const albumRef = useRef<AlbumData | null>(album);
  albumRef.current = album;
  const downloadingRef = useRef(downloading);
  downloadingRef.current = downloading;
  const activeThumbRef = useRef<HTMLButtonElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const topAnchorRef = useRef<HTMLDivElement>(null);

  const photo = selected === null ? null : album?.photos[selected];
  const photoId = photo?.id;
  const media = photo?.items[mediaIndex];
  const mediaCount = photo?.items.length ?? 0;
  const mediaCountRef = useRef(mediaCount);
  mediaCountRef.current = mediaCount;

  const applyAlbumUpdate = useCallback(
    (freshAlbum: AlbumData, addedIds: string[]) => {
      const curSelected = selectedRef.current;
      const curAlbum = albumRef.current;

      if (curSelected !== null && curAlbum?.photos[curSelected]) {
        const activePhotoId = curAlbum.photos[curSelected].id;
        const newIndex = freshAlbum.photos.findIndex((p) => p.id === activePhotoId);
        if (newIndex === -1) {
          setSelected(null);
        } else if (newIndex !== curSelected) {
          setSelected(newIndex);
        }
      }

      setAlbum(freshAlbum);
      setError('');
      onCountChange?.(booth, freshAlbum.photos.length);

      if (addedIds.length > 0 && curAlbum !== null) {
        setNewIds((prev) => Array.from(new Set([...addedIds, ...prev])));
        setNewArrivalCount((prev) => prev + addedIds.length);
        if (highlightTimerRef.current !== null) {
          window.clearTimeout(highlightTimerRef.current);
        }
        highlightTimerRef.current = window.setTimeout(() => {
          setNewIds([]);
        }, NEW_CARD_HIGHLIGHT_MS);
      }
    },
    [booth, onCountChange],
  );

  useEffect(() => {
    const cached = getCachedBoothEntry(booth);
    if (cached) {
      onCountChange?.(booth, cached.album.photos.length);
    }
  }, [booth, onCountChange]);

  useEffect(() => {
    return subscribeBoothUpdates(booth, (event) => {
      applyAlbumUpdate(event.album, event.addedIds);
    });
  }, [booth, applyAlbumUpdate]);

  useEffect(() => {
    let cancelled = false;
    const hasCached = Boolean(getCachedBoothEntry(booth));
    if (!hasCached) setError('');
    syncBoothAlbum(booth, { forceFresh: attempt > 0 })
      .then((result) => {
        if (cancelled) return;
        if (!albumRef.current || result.status === 'updated') {
          applyAlbumUpdate(result.album, []);
        }
      })
      .catch(() => {
        if (cancelled || albumRef.current) return;
        setError(
          isVideoBooth
            ? 'Koleksi videobooth belum bisa dimuat. Tekan Coba lagi untuk memuat ulang.'
            : 'Koleksi photobooth belum bisa dimuat. Tekan Coba lagi untuk memuat ulang.',
        );
      });
    return () => {
      cancelled = true;
    };
  }, [attempt, booth, isVideoBooth, applyAlbumUpdate]);

  useEffect(() => {
    const triggerSilentSync = () => {
      if (document.visibilityState !== 'visible' || downloadingRef.current) return;
      void syncBoothAlbum(booth).catch(() => {
        /* Ignore transient background poll errors. */
      });
    };

    const pollInterval = window.setInterval(triggerSilentSync, ACTIVE_POLL_MS);
    document.addEventListener('visibilitychange', triggerSilentSync);
    window.addEventListener('focus', triggerSilentSync);
    window.addEventListener('online', triggerSilentSync);

    return () => {
      window.clearInterval(pollInterval);
      document.removeEventListener('visibilitychange', triggerSilentSync);
      window.removeEventListener('focus', triggerSilentSync);
      window.removeEventListener('online', triggerSilentSync);
    };
  }, [booth]);

  useEffect(() => {
    return () => {
      if (highlightTimerRef.current !== null) {
        window.clearTimeout(highlightTimerRef.current);
      }
      if (savedTimerRef.current !== null) {
        window.clearTimeout(savedTimerRef.current);
      }
      downloadController.current?.abort();
    };
  }, []);

  async function handleManualRefresh() {
    if (isRefreshing) return;
    setIsRefreshing(true);
    try {
      const result = await syncBoothAlbum(booth, { forceFresh: true });
      if (!albumRef.current) {
        applyAlbumUpdate(result.album, []);
      }
    } catch {
      if (!albumRef.current) {
        setError(
          isVideoBooth
            ? 'Koleksi videobooth belum bisa dimuat. Tekan Coba lagi untuk memuat ulang.'
            : 'Koleksi photobooth belum bisa dimuat. Tekan Coba lagi untuk memuat ulang.',
        );
      }
    } finally {
      setIsRefreshing(false);
    }
  }

  function jumpToLatest() {
    setNewArrivalCount(0);
    topAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  useEffect(() => {
    if (!photoId) return;
    downloadController.current?.abort();
    setDownloading(null);
    setDownloadProgress(null);
    setByteProgress(null);
    setDownloadSaved(null);
    setDownloadError('');
    triggerRef.current =
      gridRef.current?.querySelector<HTMLButtonElement>(`[data-session-id="${photoId}"]`) ??
      triggerRef.current;
  }, [photoId]);

  useEffect(() => {
    activeThumbRef.current?.scrollIntoView({
      block: 'nearest',
      inline: 'nearest',
      behavior: 'instant',
    });
  }, [selected, mediaIndex]);

  const closePreview = useCallback(() => {
    if (closeFallbackTimerRef.current !== null) {
      window.clearTimeout(closeFallbackTimerRef.current);
      closeFallbackTimerRef.current = null;
    }
    const token = historyTokenRef.current;
    if (
      token !== null &&
      window.history.state &&
      typeof window.history.state === 'object' &&
      (window.history.state as Record<string, unknown>).__srPreviewModal === token
    ) {
      window.history.back();
      closeFallbackTimerRef.current = window.setTimeout(() => {
        closeFallbackTimerRef.current = null;
        historyTokenRef.current = null;
        setSelected(null);
      }, 180);
      return;
    }
    historyTokenRef.current = null;
    setSelected(null);
  }, []);

  const previewOpen = selected !== null;

  useEffect(() => {
    if (!previewOpen) return;
    const token = ++previewHistoryTokenCounter;
    historyTokenRef.current = token;

    try {
      const currentState =
        window.history.state && typeof window.history.state === 'object'
          ? (window.history.state as Record<string, unknown>)
          : {};
      window.history.pushState(
        { ...currentState, __srPreviewModal: token },
        '',
        window.location.href,
      );
    } catch {
      historyTokenRef.current = null;
    }

    const handlePopState = (event: PopStateEvent) => {
      const activeToken =
        event.state && typeof event.state === 'object'
          ? (event.state as Record<string, unknown>).__srPreviewModal
          : undefined;
      if (activeToken !== token) {
        if (closeFallbackTimerRef.current !== null) {
          window.clearTimeout(closeFallbackTimerRef.current);
          closeFallbackTimerRef.current = null;
        }
        historyTokenRef.current = null;
        setSelected(null);
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      if (closeFallbackTimerRef.current !== null) {
        window.clearTimeout(closeFallbackTimerRef.current);
        closeFallbackTimerRef.current = null;
      }
      if (
        historyTokenRef.current === token &&
        window.history.state &&
        typeof window.history.state === 'object' &&
        (window.history.state as Record<string, unknown>).__srPreviewModal === token
      ) {
        historyTokenRef.current = null;
        window.history.back();
      }
    };
  }, [previewOpen]);

  useEffect(() => {
    onInteractionChange?.({ previewOpen, downloading: downloading !== null });
  }, [previewOpen, downloading, onInteractionChange]);

  useEffect(() => {
    if (!previewOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const keydown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closePreview();
      if (!(event.target instanceof HTMLVideoElement)) {
        if (event.key === 'ArrowRight') {
          event.preventDefault();
          setMediaIndex((value) => Math.min(mediaCountRef.current - 1, value + 1));
        }
        if (event.key === 'ArrowLeft') {
          event.preventDefault();
          setMediaIndex((value) => Math.max(0, value - 1));
        }
      }
      if (event.key === 'Tab') {
        const elements = dialogRef.current?.querySelectorAll<HTMLElement>(
          'button:not(:disabled), a[href], video[controls]',
        );
        const first = elements?.[0];
        const last = elements?.[elements.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };
    document.addEventListener('keydown', keydown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', keydown);
      triggerRef.current?.focus({ preventScroll: true });
      triggerRef.current?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    };
  }, [previewOpen, closePreview]);

  async function downloadMedia(all = false) {
    if (!photo || !media || downloading) return;

    if (savedTimerRef.current) {
      window.clearTimeout(savedTimerRef.current);
      savedTimerRef.current = null;
    }
    setDownloadSaved(null);
    setDownloadError('');

    // Instant re-save if the exact same single file was already downloaded in this session
    if (!all && cachedSingleRef.current?.id === media.id) {
      triggerBlobDownload(cachedSingleRef.current.blob, cachedSingleRef.current.filename);
      setDownloadSaved('file');
      savedTimerRef.current = window.setTimeout(() => setDownloadSaved(null), 2200);
      onDownloadReady?.();
      return;
    }

    setDownloading(all ? 'session' : 'file');
    setDownloadProgress(null);
    setByteProgress(
      all
        ? null
        : {
            loaded: 0,
            total: media.fileSize ?? photo.fileSize ?? 0,
            percent: 0,
          },
    );
    const controller = new AbortController();
    downloadController.current = controller;

    const fetchItemBlob = async (
      item: SessionMedia,
      index: number,
      onItemProgress?: (progress: DownloadByteProgress) => void,
    ) => {
      const fallbackExt = item.type === 'video' ? 'mp4' : item.type === 'gif' ? 'gif' : 'jpg';
      return fetchMediaBlobDirect({
        originalUrl: item.original,
        fallbackApiUrl: `/api/semeru-reptil/download?type=${booth}&id=${encodeURIComponent(photo.id)}&item=${encodeURIComponent(item.id)}`,
        fallbackBase: `Komukuna-SemeruReptil-${photo.id}-${index + 1}`,
        fallbackExt,
        expectedSize: item.fileSize ?? photo.fileSize,
        onProgress: onItemProgress,
        signal: controller.signal,
      });
    };

    try {
      if (all) {
        const items = photo.items;
        if (!items.length) return;
        setDownloadProgress({ current: 0, total: items.length });

        const results = await Promise.allSettled(
          items.map(async (item, index) => {
            const result = await fetchItemBlob(item, index);
            setDownloadProgress((prev) => ({
              current: (prev?.current ?? 0) + 1,
              total: items.length,
            }));
            return result;
          }),
        );

        if (controller.signal.aborted) return;

        let successCount = 0;
        for (let i = 0; i < results.length; i++) {
          if (controller.signal.aborted) break;
          const res = results[i];
          if (res.status === 'fulfilled') {
            successCount++;
            triggerBlobDownload(res.value.blob, res.value.filename);
            if (i < results.length - 1) {
              await new Promise((resolve) => setTimeout(resolve, 250));
            }
          }
        }

        if (successCount === 0) {
          throw new Error('Unduhan belum berhasil. Silakan coba lagi.');
        }
        if (successCount < items.length) {
          setDownloadError(
            `${successCount} dari ${items.length} berkas berhasil diunduh. Beberapa berkas belum berhasil.`,
          );
        }
        if (!controller.signal.aborted) {
          setDownloadSaved('session');
          savedTimerRef.current = window.setTimeout(() => setDownloadSaved(null), 2200);
          onDownloadReady?.();
        }
      } else {
        const result = await fetchItemBlob(media, mediaIndex, (progress) => {
          if (!controller.signal.aborted) {
            setByteProgress(progress);
          }
        });
        if (controller.signal.aborted) return;
        cachedSingleRef.current = { id: media.id, blob: result.blob, filename: result.filename };
        triggerBlobDownload(result.blob, result.filename);
        setDownloadSaved('file');
        savedTimerRef.current = window.setTimeout(() => setDownloadSaved(null), 2200);
        onDownloadReady?.();
      }
    } catch (err) {
      if (!controller.signal.aborted) {
        setDownloadError(
          err instanceof Error ? err.message : 'Unduhan belum berhasil. Silakan coba lagi.',
        );
      }
    } finally {
      if (downloadController.current === controller) {
        setDownloading(null);
        setDownloadProgress(null);
        setByteProgress(null);
      }
    }
  }

  function move(direction: number) {
    setMediaIndex((value) => Math.max(0, Math.min(mediaCount - 1, value + direction)));
  }

  function changeSession(direction: number) {
    if (!album || selected === null) return;
    const next = Math.max(0, Math.min(album.photos.length - 1, selected + direction));
    setLimit((value) => Math.max(value, Math.ceil((next + 1) / 36) * 36));
    setMediaIndex(0);
    setSelected(next);
  }

  const embedUrl = getAlbumEmbedUrl(booth);
  const singleVideoMode = Boolean(media && media.type === 'video' && mediaCount === 1);
  const videoSizeLabel = formatFileSize(media?.fileSize ?? photo?.fileSize);
  const newIdSet = newIds.length > 0 ? new Set(newIds) : null;

  return (
    <div className={styles.album} data-booth={booth} ref={topAnchorRef}>
      <div className={styles.toolbar}>
        <div className={styles.toolbarInfo}>
          <div className={styles.toolbarTitleRow}>
            <span className={styles.label}>
              {isVideoBooth ? 'KOLEKSI VIDEOBOOTH 360°' : 'KOLEKSI SESI PHOTOBOOTH'}
            </span>
            <span className={styles.liveBadge} title="Galeri otomatis memuat foto dan video terbaru">
              <span className={styles.liveDot} aria-hidden="true" />
              Live · Otomatis
            </span>
          </div>
          <p>
            {album
              ? album.photos.length > 0
                ? isVideoBooth
                  ? `${album.photos.length} video HD · ketuk untuk putar & unduh`
                  : `${album.photos.length} sesi · ketuk untuk lihat semua isinya`
                : isVideoBooth
                  ? 'Menunggu video pertama dari booth Pasar Semeru'
                  : 'Menunggu sesi pertama dari booth Pasar Semeru'
              : isVideoBooth
                ? 'Menyiapkan koleksi video Semeru Reptil Land…'
                : 'Menyiapkan koleksi foto Semeru Reptil Land…'}
          </p>
        </div>

        <div className={styles.toolbarControls}>
          <button
            type="button"
            className={styles.refreshButton}
            onClick={handleManualRefresh}
            disabled={isRefreshing}
            aria-label={isVideoBooth ? 'Segarkan daftar video terbaru' : 'Segarkan daftar foto terbaru'}
            title="Cek pembaruan terbaru sekarang"
          >
            <RefreshCw size={16} className={isRefreshing ? styles.spinner : undefined} />
          </button>

          <div className={styles.density} role="group" aria-label="Jumlah kolom galeri">
            {([3, 4] as const).map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={columns === value}
                onClick={() => setColumns(value)}
                aria-label={`${value} kolom`}
              >
                {value}
                <span> kolom</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {newArrivalCount > 0 && (
        <div className={styles.newArrivalWrap} role="status" aria-live="polite">
          <button type="button" className={styles.newArrivalBar} onClick={jumpToLatest}>
            <ArrowUp size={15} aria-hidden="true" />
            <span>
              +{newArrivalCount}{' '}
              {isVideoBooth ? 'video terbaru masuk' : 'sesi foto terbaru masuk'} · Lihat terbaru
            </span>
          </button>
        </div>
      )}

      {!album && !error && (
        <div
          className={styles.skeletons}
          data-columns={columns}
          data-booth={booth}
          aria-label="Memuat album"
          aria-busy="true"
        >
          {Array.from({ length: 12 }, (_, index) => (
            <div key={index} />
          ))}
          <span className={styles.srOnly} role="status">
            Sedang memuat album…
          </span>
        </div>
      )}

      {error && (
        <div className={styles.empty} role="alert">
          {isVideoBooth ? <Film size={32} /> : <Images size={32} />}
          <h3>Koleksi belum terbuka.</h3>
          <p>{error}</p>
          <button type="button" onClick={() => setAttempt((value) => value + 1)}>
            <RefreshCw size={16} />
            Coba lagi
          </button>
        </div>
      )}

      {error && embedUrl && (
        <div className={styles.embedFallback}>
          <iframe
            allow="web-share"
            src={embedUrl}
            style={{ width: '100%', height: '100%', border: 0 }}
            frameBorder="0"
            title={`Album ${isVideoBooth ? 'Videobooth' : 'Photobooth'} ${SEMERU_REPTIL_EVENT.title}`}
          />
        </div>
      )}

      {album && album.photos.length === 0 && (
        <div className={styles.empty}>
          <div className={styles.emptyMascots} aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/semeru-reptil/chameleon.webp" alt="" width={322} height={360} loading="lazy" decoding="async" className={styles.emptyMascotSide} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/semeru-reptil/gecko.webp" alt="" width={280} height={360} loading="lazy" decoding="async" className={styles.emptyMascotMain} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/semeru-reptil/dragon.webp" alt="" width={344} height={360} loading="lazy" decoding="async" className={styles.emptyMascotSide} />
          </div>
          <span className={styles.emptyEyebrow}>
            {isVideoBooth
              ? 'VIDEOBOOTH 360° · SIAP MENERIMA VIDEO'
              : 'PHOTOBOOTH · SIAP MENERIMA FOTO'}
          </span>
          <h3>
            {isVideoBooth
              ? 'Videobooth 360° siap beraksi!'
              : 'Photobooth Semeru Reptil Land siap beraksi!'}
          </h3>
          <p>
            {isVideoBooth
              ? `Hasil rekaman videobooth 360° di ${SEMERU_REPTIL_EVENT.venue} akan langsung muncul otomatis di sini saat acara berlangsung.`
              : `Hasil foto pengunjung di booth ${SEMERU_REPTIL_EVENT.venue} akan langsung muncul otomatis di sini setiap beberapa detik.`}
          </p>
          <div className={styles.emptySchedule}>
            <span>{SEMERU_REPTIL_EVENT.dateLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{SEMERU_REPTIL_EVENT.timeLabel}</span>
          </div>
          <button type="button" onClick={handleManualRefresh} disabled={isRefreshing}>
            <RefreshCw size={16} className={isRefreshing ? styles.spinner : undefined} />
            {isRefreshing
              ? 'Mengecek pembaruan…'
              : isVideoBooth
                ? 'Cek video terbaru'
                : 'Cek foto terbaru'}
          </button>
        </div>
      )}

      {album && album.photos.length > 0 && (
        <>
          <div ref={gridRef} className={styles.grid} data-columns={columns} data-booth={booth}>
            {album.photos.slice(0, limit).map((item, index) => {
              const cardIsVideo = isVideoBooth || item.mediaType === 'video';
              const isNewCard = Boolean(newIdSet?.has(item.id));
              return (
                <button
                  type="button"
                  className={`${styles.card} ${cardIsVideo ? styles.videoCard : ''}`}
                  key={item.id}
                  data-session-id={item.id}
                  data-new={isNewCard || undefined}
                  onClick={(event) => {
                    triggerRef.current = event.currentTarget;
                    setMediaIndex(0);
                    setSelected(index);
                    if (newArrivalCount > 0) setNewArrivalCount(0);
                  }}
                  aria-label={
                    cardIsVideo
                      ? `Putar video ${index + 1}`
                      : `Buka sesi ${index + 1}, ${item.items.length} berkas`
                  }
                  aria-haspopup="dialog"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.thumbnail}
                    alt={
                      cardIsVideo
                        ? `Cuplikan videobooth Semeru Reptil Land ${index + 1}`
                        : `Momen photobooth Semeru Reptil Land ${index + 1}`
                    }
                    loading={index < 9 ? 'eager' : 'lazy'}
                    fetchPriority={index < 6 ? 'high' : 'auto'}
                    decoding="async"
                  />
                  {isNewCard && (
                    <span className={styles.newTag} aria-hidden="true">
                      BARU
                    </span>
                  )}
                  {cardIsVideo ? (
                    <>
                      <span className={styles.videoPlayOverlay} aria-hidden="true">
                        <Play size={20} fill="currentColor" strokeWidth={1.6} />
                      </span>
                      <span className={styles.videoTag} aria-hidden="true">
                        <Film size={11} />
                        MP4
                      </span>
                    </>
                  ) : (
                    item.hasSession && (
                      <span className={styles.sessionBadge} aria-hidden="true">
                        <Images size={12} />
                        {item.items.length}
                      </span>
                    )
                  )}
                  <span className={styles.photoNumber} aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </button>
              );
            })}
          </div>

          {limit < album.photos.length && (
            <button
              type="button"
              className={styles.loadMore}
              onClick={() => setLimit((value) => value + 36)}
            >
              {isVideoBooth ? 'Lihat video lainnya' : 'Lihat sesi lainnya'}
              <span>{Math.min(36, album.photos.length - limit)} berikutnya</span>
            </button>
          )}

          <p className={styles.albumNote}>
            {isVideoBooth
              ? 'Ketuk video untuk memutar pratinjau HD dan mengunduh berkas MP4 asli. Video baru masuk otomatis.'
              : 'Satu kartu = satu sesi. Buka untuk melihat foto berframe, foto mentah, dan GIF yang tersedia.'}
          </p>
        </>
      )}

      {photo && media && selected !== null && (
        <div
          className={styles.backdrop}
          onClick={(event) => {
            if (event.target === event.currentTarget) closePreview();
          }}
        >
          <div
            ref={dialogRef}
            className={`${styles.preview} ${singleVideoMode ? styles.previewVideo : ''}`}
            style={
              {
                '--media-ratio':
                  mediaSize?.id === media.id
                    ? mediaSize.ratio
                    : media.width && media.height
                      ? media.width / media.height
                      : media.type === 'video'
                        ? 0.5625
                        : 1.5,
              } as CSSProperties
            }
            role="dialog"
            aria-modal="true"
            aria-labelledby="photo-title"
            aria-describedby="photo-help"
          >
            <header className={styles.previewHeader}>
              <div>
                <span className={styles.label}>
                  {singleVideoMode ? 'VIDEOBOOTH 360° HD' : 'SEMUA MOMEN DALAM SESI INI'}
                </span>
                <h3 id="photo-title">
                  {singleVideoMode ? `Video ${selected + 1}` : `Sesi ${selected + 1}`}{' '}
                  <span>
                    {singleVideoMode
                      ? videoSizeLabel
                        ? `· ${videoSizeLabel}`
                        : '· HD MP4'
                      : `· ${mediaCount} berkas`}
                  </span>
                </h3>
              </div>
              <button
                type="button"
                ref={closeRef}
                onClick={closePreview}
                aria-label="Tutup pratinjau, kembali ke galeri"
              >
                <X size={22} />
              </button>
            </header>

            <div className={styles.sessionSwitch}>
              <button
                type="button"
                disabled={!!downloading || selected === 0}
                onClick={() => changeSession(-1)}
              >
                <ChevronLeft size={16} />
                {singleVideoMode ? 'Video sebelumnya' : 'Sesi sebelumnya'}
              </button>
              <span>
                {selected + 1} / {album?.photos.length}
              </span>
              <button
                type="button"
                disabled={!!downloading || selected === (album?.photos.length ?? 0) - 1}
                onClick={() => changeSession(1)}
              >
                {singleVideoMode ? 'Video berikutnya' : 'Sesi berikutnya'}
                <ChevronRight size={16} />
              </button>
            </div>

            <div
              className={styles.viewer}
              onTouchStart={(event) => {
                if (event.touches.length !== 1 || event.target instanceof HTMLVideoElement) {
                  touchRef.current = null;
                  return;
                }
                touchRef.current = {
                  x: event.touches[0].clientX,
                  y: event.touches[0].clientY,
                };
              }}
              onTouchEnd={(event) => {
                const start = touchRef.current;
                touchRef.current = null;
                if (!start || !event.changedTouches[0]) return;
                const dx = event.changedTouches[0].clientX - start.x;
                const dy = event.changedTouches[0].clientY - start.y;
                if (Math.abs(dx) > 70 && Math.abs(dy) < 50) {
                  if (singleVideoMode) changeSession(dx < 0 ? 1 : -1);
                  else move(dx < 0 ? 1 : -1);
                }
              }}
            >
              <MediaPreview
                key={`${photo.id}-${media.id}-${media.preview}-${media.original}`}
                media={media}
                label={`${media.label}, ${singleVideoMode ? 'video' : 'sesi'} ${selected + 1}`}
                onSize={setMediaSize}
                paused={downloading !== null}
              />
            </div>

            {!singleVideoMode && (
              <>
                <div className={styles.previewNav}>
                  <button
                    type="button"
                    disabled={mediaIndex === 0}
                    onClick={() => move(-1)}
                    aria-label="Berkas sebelumnya dalam sesi ini"
                  >
                    <ChevronLeft size={22} />
                  </button>
                  <p id="photo-help" aria-live="polite">
                    <strong>
                      {media.label} · {mediaIndex + 1}/{mediaCount}
                    </strong>
                    <span>
                      {mediaIndex === mediaCount - 1
                        ? 'Berkas terakhir dalam sesi ini'
                        : 'Geser untuk melihat isi sesi ini'}
                    </span>
                  </p>
                  <button
                    type="button"
                    disabled={mediaIndex === mediaCount - 1}
                    onClick={() => move(1)}
                    aria-label="Berkas berikutnya dalam sesi ini"
                  >
                    <ChevronRight size={22} />
                  </button>
                </div>

                <div className={styles.filmstrip} role="group" aria-label="Pilih berkas dalam sesi ini">
                  {photo.items.map((item, index) => (
                    <button
                      type="button"
                      key={item.id}
                      ref={index === mediaIndex ? activeThumbRef : undefined}
                      aria-pressed={index === mediaIndex}
                      aria-label={`${item.label}, berkas ${index + 1} dari ${mediaCount}`}
                      onClick={() => setMediaIndex(index)}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={item.thumbnail} alt="" loading="lazy" decoding="async" />
                      {item.type === 'video' && <Play size={13} aria-hidden="true" />}
                      <span>
                        {item.label === 'Foto mentah'
                          ? `Foto ${index + 1}`
                          : item.type === 'gif'
                            ? 'GIF'
                            : item.type === 'video'
                              ? 'Video'
                              : 'Frame'}
                      </span>
                    </button>
                  ))}
                </div>
              </>
            )}

            <footer className={styles.previewFooter}>
              {singleVideoMode ? (
                <>
                  <p id="photo-help" className={styles.srOnly}>
                    Pratinjau video 360 derajat kualitas penuh siap diunduh.
                  </p>
                  <button
                    className={`${styles.download} ${downloading === 'file' ? styles.downloadActive : ''} ${downloadSaved === 'file' ? styles.downloadDone : ''}`}
                    type="button"
                    disabled={!!downloading}
                    aria-busy={downloading === 'file'}
                    onClick={() => downloadMedia(false)}
                  >
                    {downloading === 'file' && (
                      <>
                        <span
                          className={styles.downloadFill}
                          aria-hidden="true"
                          style={{
                            transform: `scaleX(${Math.max(0.06, (byteProgress?.percent ?? 8) / 100)})`,
                          }}
                        />
                        <span className={styles.downloadSheen} aria-hidden="true" />
                      </>
                    )}
                    <span className={styles.downloadContent}>
                      {downloading === 'file' ? (
                        <LoaderCircle size={18} className={styles.spinner} aria-hidden="true" />
                      ) : downloadSaved === 'file' ? (
                        <Check size={18} aria-hidden="true" />
                      ) : (
                        <Download size={18} aria-hidden="true" />
                      )}
                      <span>
                        {downloading === 'file'
                          ? byteProgress && byteProgress.loaded > 0 && byteProgress.percent !== null
                            ? `Mengunduh ${byteProgress.percent}% · ${formatFileSize(byteProgress.loaded)}${byteProgress.total ? ` / ${formatFileSize(byteProgress.total)}` : ''}`
                            : 'Menghubungkan ke server video…'
                          : downloadSaved === 'file'
                            ? 'Video tersimpan ke perangkat!'
                            : `Unduh Video HD (MP4)${videoSizeLabel ? ` · ${videoSizeLabel}` : ''}`}
                      </span>
                    </span>
                  </button>
                  <p className={styles.zipHint} role="status" aria-live="polite">
                    {downloading === 'file'
                      ? 'Sedang mengunduh video HD langsung dari CDN… mohon jangan tutup halaman ini.'
                      : downloadSaved === 'file'
                        ? 'Selesai! Cek folder Unduhan / Galeri di perangkatmu.'
                        : 'Video MP4 kualitas asli diunduh langsung dari CDN ke perangkatmu.'}
                  </p>
                </>
              ) : (
                <>
                  <button
                    className={`${styles.download} ${downloading === 'session' ? styles.downloadActive : ''} ${downloadSaved === 'session' ? styles.downloadDone : ''}`}
                    type="button"
                    disabled={!!downloading || mediaCount === 0}
                    aria-busy={downloading === 'session'}
                    onClick={() => downloadMedia(true)}
                  >
                    {downloading === 'session' && (
                      <>
                        <span
                          className={styles.downloadFill}
                          aria-hidden="true"
                          style={{
                            transform: `scaleX(${Math.max(
                              0.08,
                              downloadProgress && downloadProgress.total > 0
                                ? downloadProgress.current / downloadProgress.total
                                : 0.12,
                            )})`,
                          }}
                        />
                        <span className={styles.downloadSheen} aria-hidden="true" />
                      </>
                    )}
                    <span className={styles.downloadContent}>
                      {downloading === 'session' ? (
                        <LoaderCircle size={18} className={styles.spinner} aria-hidden="true" />
                      ) : downloadSaved === 'session' ? (
                        <Check size={18} aria-hidden="true" />
                      ) : (
                        <Download size={18} aria-hidden="true" />
                      )}
                      <span>
                        {downloading === 'session'
                          ? downloadProgress
                            ? `Mengunduh (${downloadProgress.current}/${downloadProgress.total})…`
                            : 'Mengunduh semua…'
                          : downloadSaved === 'session'
                            ? 'Semua berkas tersimpan!'
                            : `Unduh semua sesi ini (${mediaCount})`}
                      </span>
                    </span>
                  </button>
                  <div className={styles.fileActions}>
                    <button
                      type="button"
                      disabled={!!downloading}
                      onClick={() => downloadMedia(false)}
                    >
                      {downloading === 'file' ? (
                        <LoaderCircle size={15} className={styles.spinner} aria-hidden="true" />
                      ) : downloadSaved === 'file' ? (
                        <Check size={15} aria-hidden="true" />
                      ) : (
                        <Download size={15} aria-hidden="true" />
                      )}
                      {downloading === 'file'
                        ? byteProgress && byteProgress.percent !== null && byteProgress.loaded > 0
                          ? `Mengunduh ${byteProgress.percent}%…`
                          : 'Menyiapkan…'
                        : downloadSaved === 'file'
                          ? 'Berkas tersimpan!'
                          : 'Unduh berkas ini'}
                    </button>
                  </div>
                  <p className={styles.zipHint} role="status" aria-live="polite">
                    {downloading === 'session'
                      ? 'Mengunduh semua berkas satu per satu. Tunggu sebentar, ya…'
                      : photo.sessionComplete
                        ? 'Semua berkas asli sesi ini akan diunduh satu per satu secara bersamaan.'
                        : 'Sebagian berkas belum lengkap. Berkas yang sudah tampil akan diunduh bersamaan.'}
                  </p>
                </>
              )}
              {downloadError && (
                <p className={styles.downloadError} role="alert">
                  {downloadError}
                </p>
              )}
            </footer>
          </div>
        </div>
      )}
    </div>
  );
}

export default function NativeAlbum(props: NativeAlbumProps) {
  const albumUrl = ALBUM_URLS[props.booth];
  const isVideo = props.booth === 'videobooth';

  if (!albumUrl) {
    return (
      <div className={styles.empty} role="status">
        <div className={styles.emptyMascots} aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/semeru-reptil/snake.webp" alt="" width={350} height={360} loading="lazy" decoding="async" className={styles.emptyMascotSide} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/semeru-reptil/python.webp" alt="" width={360} height={313} loading="lazy" decoding="async" className={styles.emptyMascotMain} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/semeru-reptil/chameleon.webp" alt="" width={322} height={360} loading="lazy" decoding="async" className={styles.emptyMascotSide} />
        </div>
        <span className={styles.emptyEyebrow}>
          {isVideo ? 'VIDEOBOOTH 360° · SEGERA HADIR' : 'PHOTOBOOTH · SEGERA HADIR'}
        </span>
        <h3>
          {isVideo
            ? 'Koleksi Videobooth 360° sedang disiapkan.'
            : 'Koleksi Photobooth sedang disiapkan.'}
        </h3>
        <p>
          Hasil {isVideo ? 'videobooth 360° HD' : 'photobooth'} {SEMERU_REPTIL_EVENT.title} di{' '}
          {SEMERU_REPTIL_EVENT.venue} akan tampil otomatis di sini begitu booth mulai berjalan.
        </p>
        <div className={styles.emptySchedule}>
          <span>{SEMERU_REPTIL_EVENT.dateLabel}</span>
          <span aria-hidden="true">·</span>
          <span>{SEMERU_REPTIL_EVENT.timeLabel}</span>
        </div>
      </div>
    );
  }
  return <ConnectedAlbum key={props.booth} {...props} />;
}
