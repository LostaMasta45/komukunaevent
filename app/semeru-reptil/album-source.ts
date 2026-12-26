import { createHash } from 'node:crypto';
import {
  ALBUM_SOURCE_URLS,
  type AlbumData,
  type AlbumPhoto,
  type BoothKind,
  type SessionMedia,
} from './album-config';

export type AlbumSnapshot = {
  data: AlbumData;
  etag: string;
  fetchedAt: number;
};

type AlbumCacheStore = {
  snapshots: Map<BoothKind, AlbumSnapshot>;
  inflight: Map<BoothKind, Promise<AlbumSnapshot>>;
};

const FRESH_TTL_MS = 2200;
const STALE_TTL_MS = 30000;

function getCacheStore(): AlbumCacheStore {
  const globalStore = globalThis as typeof globalThis & {
    __semeruReptilAlbumCacheV2?: AlbumCacheStore;
  };
  if (!globalStore.__semeruReptilAlbumCacheV2) {
    globalStore.__semeruReptilAlbumCacheV2 = {
      snapshots: new Map<BoothKind, AlbumSnapshot>(),
      inflight: new Map<BoothKind, Promise<AlbumSnapshot>>(),
    };
  }
  return globalStore.__semeruReptilAlbumCacheV2;
}

function decode(value: string) {
  return value
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function isMediaUrl(url: URL) {
  return (
    url.protocol === 'https:' &&
    [
      'cdn-bz-op.fotoshare.co',
      'cdn-bz.fotoshare.co',
      'fotoshare.s3.us-east-005.backblazeb2.com',
    ].includes(url.hostname)
  );
}

function positiveInt(value: unknown): number | undefined {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? Math.round(parsed) : undefined;
}

function readSessions(html: string): Record<string, unknown> {
  const marker = /\b(?:let|const|var)\s+sessionImages\s*=\s*/.exec(html);
  if (!marker) return {};
  const start = marker.index + marker[0].length;
  if (html[start] !== '{') return {};
  let depth = 0;
  let quoted = false;
  let escaped = false;
  for (let index = start; index < html.length; index++) {
    const char = html[index];
    if (quoted) {
      if (escaped) escaped = false;
      else if (char === '\\') escaped = true;
      else if (char === '"') quoted = false;
    } else if (char === '"') quoted = true;
    else if (char === '{') depth++;
    else if (char === '}' && --depth === 0) {
      try {
        return JSON.parse(html.slice(start, index + 1));
      } catch {
        return {};
      }
    }
  }
  return {};
}

function sessionMedia(value: unknown, booth: BoothKind): SessionMedia | null {
  if (!value || typeof value !== 'object') return null;
  const item = value as Record<string, unknown>;
  if (typeof item.hash !== 'string' || !/^[\w-]+$/.test(item.hash) || typeof item.img !== 'string') {
    return null;
  }
  try {
    const original = new URL(item.img);
    const thumbnail = new URL(typeof item.thumb_url === 'string' ? item.thumb_url : item.img);
    if (!isMediaUrl(original) || !isMediaUrl(thumbnail)) return null;
    const extension = original.pathname.split('.').pop()?.toLowerCase();
    const fileType = typeof item.fileType === 'string' ? item.fileType.toLowerCase() : '';
    const type: SessionMedia['type'] =
      extension === 'gif' || fileType === 'gif'
        ? 'gif'
        : ['mp4', 'webm', 'mov'].includes(extension ?? '') || ['mp4', 'webm', 'mov'].includes(fileType)
          ? 'video'
          : 'image';

    thumbnail.searchParams.delete('aspect_ratio');
    thumbnail.searchParams.set('width', type === 'video' ? '320' : '220');

    const preview = new URL(original);
    if (type === 'image') {
      preview.hostname = 'cdn-bz-op.fotoshare.co';
      preview.searchParams.set('width', '1280');
    }

    const raw = /\/IMG_[^/]+$/i.test(original.pathname);
    const label =
      type === 'gif'
        ? 'GIF'
        : type === 'video'
          ? booth === 'videobooth'
            ? 'Video 360° HD'
            : 'Video / animasi'
          : raw
            ? 'Foto mentah'
            : 'Foto berframe';

    return {
      id: item.hash,
      original: original.href,
      thumbnail: thumbnail.href,
      preview: preview.href,
      sourceUrl: `https://fotoshare.co/i/${item.hash}`,
      type,
      label,
      width: positiveInt(item.width),
      height: positiveInt(item.height),
      fileSize: positiveInt(item.fileSize),
    };
  } catch {
    return null;
  }
}

function mediaOrder(item: SessionMedia) {
  return item.type === 'gif' ? 2 : item.type === 'video' ? 3 : item.label === 'Foto mentah' ? 0 : 1;
}

function computeAlbumEtag(data: AlbumData): string {
  const hash = createHash('sha1');
  hash.update(`${data.booth}|${data.title}|${data.photos.length}`);
  for (const photo of data.photos) {
    hash.update(`|${photo.id}:${photo.sessionComplete ? 1 : 0}:${photo.items.length}`);
    for (const item of photo.items) {
      hash.update(`,${item.id}`);
    }
  }
  return `W/"${hash.digest('hex').slice(0, 16)}"`;
}

export function parseAlbum(html: string, booth: BoothKind): AlbumData {
  const fallbackTitle = booth === 'videobooth' ? 'Videobooth 360° — Semeru Reptil Land' : 'Photobooth — Semeru Reptil Land';
  const title = decode(html.match(/<title>([^<]*)<\/title>/i)?.[1] ?? fallbackTitle);
  const sessions = readSessions(html);
  const originals = new Map<string, string>();
  for (const match of html.matchAll(/https:\/\/cdn-bz\.fotoshare\.co\/[^'"\s<>]+/g)) {
    try {
      const url = new URL(decode(match[0]));
      if (isMediaUrl(url)) originals.set(url.pathname, url.href);
    } catch {
      /* Ignore malformed inline URLs. */
    }
  }

  const photos: AlbumPhoto[] = [];
  const seen = new Set<string>();
  for (const match of html.matchAll(/<div\b([^>]*\bdata-hash="[^"]+"[^>]*)>([\s\S]*?)<\/div>/gi)) {
    const attribute = (name: string) =>
      decode(match[1].match(new RegExp(`\\b${name}="([^"]*)"`, 'i'))?.[1] ?? '');
    const id = attribute('data-hash');
    if (!/^[\w-]+$/.test(id) || seen.has(id)) continue;

    try {
      const thumbnail = new URL(attribute('data-thumb'));
      if (!isMediaUrl(thumbnail)) continue;

      const dataType = (attribute('data-type') || attribute('data-fileType')).toLowerCase();
      const isVideoCard = ['mp4', 'webm', 'mov'].includes(dataType);
      thumbnail.searchParams.delete('aspect_ratio');
      thumbnail.searchParams.set('width', isVideoCard ? '320' : '300');

      const preview = new URL(thumbnail);
      preview.searchParams.set('width', '1280');

      const session = sessions[attribute('data-session-id')];
      const sourceItems = session && typeof session === 'object' ? Object.values(session) : [];
      const items = sourceItems
        .map((entry) => sessionMedia(entry, booth))
        .filter((item): item is SessionMedia => item !== null);
      items.sort((a, b) => mediaOrder(a) - mediaOrder(b) || a.original.localeCompare(b.original));

      const matchedItem = items.find((entry) => entry.id === id) ?? items[0];
      const original = matchedItem?.original ?? originals.get(thumbnail.pathname);
      if (!original) continue;

      const mediaType: AlbumPhoto['mediaType'] =
        matchedItem?.type ?? (isVideoCard ? 'video' : dataType === 'gif' ? 'gif' : 'image');

      const width = positiveInt(attribute('data-width')) ?? matchedItem?.width;
      const height = positiveInt(attribute('data-height')) ?? matchedItem?.height;
      const fileSize = positiveInt(attribute('data-fileSize')) ?? matchedItem?.fileSize;

      const hasSession = match[2].includes('session-thumb-overlay') || items.length > 1;
      const sourceUrl = `https://fotoshare.co/i/${id}`;
      const fallbackLabel =
        mediaType === 'video' ? (booth === 'videobooth' ? 'Video 360° HD' : 'Video') : mediaType === 'gif' ? 'GIF' : 'Foto';

      photos.push({
        id,
        thumbnail: thumbnail.href,
        preview: mediaType === 'video' ? original : preview.href,
        original,
        sourceUrl,
        mediaType,
        width,
        height,
        fileSize,
        hasSession,
        items: items.length
          ? items
          : [
              {
                id,
                thumbnail: thumbnail.href,
                preview: mediaType === 'video' ? original : preview.href,
                original,
                sourceUrl,
                type: mediaType,
                label: fallbackLabel,
                width,
                height,
                fileSize,
              },
            ],
        sessionComplete: sourceItems.length > 0 ? items.length === sourceItems.length : !hasSession,
      });
      seen.add(id);
    } catch {
      /* Skip malformed media without affecting other items. */
    }
  }

  if (!photos.length && !html.includes('id="items"')) {
    throw new Error('Album tidak tersedia.');
  }
  return { booth, title, photos };
}

async function fetchSingleAlbumUrl(albumUrl: string, booth: BoothKind): Promise<AlbumData> {
  const url = `${albumUrl}${albumUrl.includes('?') ? '&' : '?'}_t=${Date.now()}`;
  const response = await fetch(url, {
    cache: 'no-store',
    headers: {
      'Cache-Control': 'no-cache, no-store, must-revalidate',
      Pragma: 'no-cache',
      Accept: 'text/html,application/xhtml+xml',
    },
    signal: AbortSignal.timeout(12000),
  });
  if (!response.ok) throw new Error('Album tidak dapat dimuat.');
  return parseAlbum(await response.text(), booth);
}

async function fetchUpstreamSnapshot(booth: BoothKind): Promise<AlbumSnapshot> {
  const albumUrls = ALBUM_SOURCE_URLS[booth].filter(Boolean);
  const fallbackTitle =
    booth === 'videobooth'
      ? 'Videobooth 360° — Semeru Reptil Land'
      : 'Photobooth — Semeru Reptil Land';

  if (!albumUrls.length) {
    const emptyData: AlbumData = {
      booth,
      title: fallbackTitle,
      photos: [],
    };
    return {
      data: emptyData,
      etag: computeAlbumEtag(emptyData),
      fetchedAt: Date.now(),
    };
  }

  const results = await Promise.allSettled(
    albumUrls.map((albumUrl) => fetchSingleAlbumUrl(albumUrl, booth)),
  );

  const succeeded = results
    .filter((entry): entry is PromiseFulfilledResult<AlbumData> => entry.status === 'fulfilled')
    .map((entry) => entry.value);

  if (!succeeded.length) {
    throw new Error('Album tidak dapat dimuat.');
  }

  const mergedPhotos: AlbumPhoto[] = [];
  const seenIds = new Set<string>();
  for (const album of succeeded) {
    for (const photo of album.photos) {
      if (seenIds.has(photo.id)) continue;
      seenIds.add(photo.id);
      mergedPhotos.push(photo);
    }
  }

  const data: AlbumData = {
    booth,
    title: succeeded[0]?.title || fallbackTitle,
    photos: mergedPhotos,
  };

  return {
    data,
    etag: computeAlbumEtag(data),
    fetchedAt: Date.now(),
  };
}

function refreshBooth(booth: BoothKind): Promise<AlbumSnapshot> {
  const store = getCacheStore();
  const existing = store.inflight.get(booth);
  if (existing) return existing;

  const task = fetchUpstreamSnapshot(booth)
    .then((snapshot) => {
      store.snapshots.set(booth, snapshot);
      return snapshot;
    })
    .finally(() => {
      if (store.inflight.get(booth) === task) {
        store.inflight.delete(booth);
      }
    });

  store.inflight.set(booth, task);
  return task;
}

export async function getAlbumSnapshot(
  booth: BoothKind,
  options?: { forceFresh?: boolean },
): Promise<AlbumSnapshot> {
  const forceFresh = options?.forceFresh === true;
  const store = getCacheStore();
  const cached = store.snapshots.get(booth);
  const age = cached ? Date.now() - cached.fetchedAt : Number.POSITIVE_INFINITY;

  if (!forceFresh && cached) {
    if (age <= FRESH_TTL_MS) return cached;
    if (age <= STALE_TTL_MS) {
      void refreshBooth(booth).catch(() => {
        /* Keep last good snapshot if a background refresh fails transiently. */
      });
      return cached;
    }
  }

  try {
    return await refreshBooth(booth);
  } catch (error) {
    if (!forceFresh && cached) return cached;
    throw error;
  }
}

export async function getAlbum(
  booth: BoothKind,
  options?: { forceFresh?: boolean },
): Promise<AlbumData> {
  const snapshot = await getAlbumSnapshot(booth, options);
  return snapshot.data;
}
