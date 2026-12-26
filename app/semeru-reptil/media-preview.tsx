'use client';

import { useEffect, useRef, useState } from 'react';
import { LoaderCircle, RefreshCw } from 'lucide-react';
import type { SessionMedia } from './album-config';
import styles from './native-album.module.css';

export default function MediaPreview({
  media,
  label,
  onSize,
  paused = false,
}: {
  media: SessionMedia;
  label: string;
  onSize: (size: { id: string; ratio: number }) => void;
  paused?: boolean;
}) {
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading');
  const [attempt, setAttempt] = useState(0);
  const imageRef = useRef<HTMLImageElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const source = media.type === 'video' ? media.original : media.preview;
  const src = attempt ? `${source}${source.includes('?') ? '&' : '?'}_retry=${attempt}` : source;
  const useCorsVideo = media.type === 'video' && source.includes('cdn-bz.fotoshare.co');

  useEffect(() => {
    const video = videoRef.current;
    if (!video || media.type !== 'video') return;
    if (paused && !video.paused) {
      video.pause();
    }
  }, [paused, media.type]);

  useEffect(() => {
    if (media.width && media.height) {
      onSize({ id: media.id, ratio: media.width / media.height });
    }
  }, [media.id, media.width, media.height, onSize]);

  useEffect(() => {
    const image = imageRef.current;
    const video = videoRef.current;
    if ((image?.complete && image.naturalWidth) || (video && video.readyState >= 2)) {
      setState('ready');
      return;
    }
    const timeout = window.setTimeout(
      () => {
        setState((current) => (current === 'loading' ? 'error' : current));
      },
      media.type === 'video' ? 30000 : 16000,
    );
    return () => window.clearTimeout(timeout);
  }, [attempt, media.type]);

  return (
    <div className={styles.mediaStage}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className={styles.previewPlaceholder}
        src={media.thumbnail}
        alt=""
        aria-hidden="true"
        data-hidden={state === 'ready' || undefined}
      />

      {state === 'loading' && (
        <span className={styles.loadingPill} role="status" aria-live="polite">
          <LoaderCircle size={15} className={styles.spinner} aria-hidden="true" />
          {media.type === 'video' ? 'Memuat video HD…' : 'Memuat foto…'}
        </span>
      )}

      {state === 'error' && (
        <span className={styles.imageStatus} role="alert">
          Berkas belum dapat ditampilkan.
          <button
            type="button"
            onClick={() => {
              setState('loading');
              setAttempt((value) => value + 1);
            }}
          >
            <RefreshCw size={16} />
            Muat ulang berkas
          </button>
        </span>
      )}

      {media.type === 'video' ? (
        <video
          ref={videoRef}
          key={attempt}
          className={styles.previewMedia}
          data-ready={state === 'ready' || undefined}
          src={src}
          crossOrigin={useCorsVideo ? 'anonymous' : undefined}
          controls
          autoPlay={!paused}
          playsInline
          loop
          preload="auto"
          poster={media.thumbnail}
          onLoadedMetadata={(event) => {
            const video = event.currentTarget;
            if (video.videoWidth && video.videoHeight) {
              onSize({ id: media.id, ratio: video.videoWidth / video.videoHeight });
            }
          }}
          onLoadedData={(event) => {
            setState('ready');
            event.currentTarget.play().catch(() => {
              /* Browser autoplay policy may require tap; native controls are visible. */
            });
          }}
          onCanPlay={(event) => {
            setState('ready');
            if (event.currentTarget.paused) {
              event.currentTarget.play().catch(() => {
                /* Ignore autoplay blocks gracefully. */
              });
            }
          }}
          onError={() => setState('error')}
          aria-label={label}
        />
      ) : (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          ref={imageRef}
          key={attempt}
          className={styles.previewMedia}
          data-ready={state === 'ready' || undefined}
          src={src}
          alt={label}
          fetchPriority="high"
          decoding="async"
          onLoad={(event) => {
            const image = event.currentTarget;
            if (image.naturalWidth && image.naturalHeight) {
              onSize({ id: media.id, ratio: image.naturalWidth / image.naturalHeight });
            }
            setState('ready');
          }}
          onError={() => setState('error')}
        />
      )}
    </div>
  );
}
