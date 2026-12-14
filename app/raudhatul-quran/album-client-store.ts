'use client';

import type { AlbumData, BoothKind } from './album-config';

export type CachedBoothEntry = {
  album: AlbumData;
  etag: string | null;
  updatedAt: number;
};

export type BoothUpdateEvent = {
  booth: BoothKind;
  album: AlbumData;
  addedIds: string[];
  isInitial: boolean;
};

export type SyncBoothResult = {
  status: 'updated' | 'unchanged';
  album: AlbumData;
  etag: string | null;
  addedIds: string[];
};

const cache = new Map<BoothKind, CachedBoothEntry>();
const inflight = new Map<BoothKind, Promise<SyncBoothResult>>();
const listeners = new Map<BoothKind, Set<(event: BoothUpdateEvent) => void>>();
const warmedThumbnails = new Set<string>();

export function getCachedBoothEntry(booth: BoothKind): CachedBoothEntry | null {
  return cache.get(booth) ?? null;
}

export function subscribeBoothUpdates(
  booth: BoothKind,
  listener: (event: BoothUpdateEvent) => void,
): () => void {
  let set = listeners.get(booth);
  if (!set) {
    set = new Set();
    listeners.set(booth, set);
  }
  set.add(listener);
  return () => {
    set?.delete(listener);
  };
}

function emitUpdate(event: BoothUpdateEvent) {
  const set = listeners.get(event.booth);
  if (!set) return;
  for (const listener of set) {
    listener(event);
  }
}

export function warmThumbnails(album: AlbumData, count = 6) {
  if (typeof window === 'undefined') return;
  for (const photo of album.photos.slice(0, count)) {
    if (!photo.thumbnail || warmedThumbnails.has(photo.thumbnail)) continue;
    warmedThumbnails.add(photo.thumbnail);
    const img = new Image();
    img.decoding = 'async';
    img.src = photo.thumbnail;
  }
}

function findAddedIds(previous: AlbumData | null, next: AlbumData): string[] {
  if (!previous) return [];
  const prevIds = new Set(previous.photos.map((photo) => photo.id));
  const added: string[] = [];
  for (const photo of next.photos) {
    if (!prevIds.has(photo.id)) added.push(photo.id);
  }
  return added;
}

export function syncBoothAlbum(
  booth: BoothKind,
  options?: { forceFresh?: boolean; warmFirst?: number },
): Promise<SyncBoothResult> {
  const forceFresh = options?.forceFresh === true;
  if (!forceFresh) {
    const existingTask = inflight.get(booth);
    if (existingTask) return existingTask;
  }

  const task = (async (): Promise<SyncBoothResult> => {
    const previous = cache.get(booth) ?? null;
    const headers: Record<string, string> = {};
    if (forceFresh) {
      headers['Cache-Control'] = 'no-cache, no-store, must-revalidate';
      headers.Pragma = 'no-cache';
    } else if (previous?.etag) {
      headers['If-None-Match'] = previous.etag;
    }

    const url = `/api/raudhatul-quran/album?type=${booth}${forceFresh ? '&fresh=1' : ''}`;
    const response = await fetch(url, {
      cache: forceFresh ? 'no-store' : 'default',
      headers,
    });

    if (response.status === 304 && previous) {
      const updatedEntry: CachedBoothEntry = {
        ...previous,
        updatedAt: Date.now(),
      };
      cache.set(booth, updatedEntry);
      return {
        status: 'unchanged',
        album: previous.album,
        etag: previous.etag,
        addedIds: [],
      };
    }

    if (!response.ok) {
      throw new Error('Album belum bisa dimuat.');
    }

    const freshAlbum = (await response.json()) as AlbumData;
    const etag = response.headers.get('etag');
    const addedIds = findAddedIds(previous?.album ?? null, freshAlbum);
    const unchangedByEtag = Boolean(previous && etag && previous.etag === etag);

    cache.set(booth, {
      album: freshAlbum,
      etag,
      updatedAt: Date.now(),
    });

    if (options?.warmFirst && options.warmFirst > 0) {
      warmThumbnails(freshAlbum, options.warmFirst);
    }

    if (unchangedByEtag) {
      return {
        status: 'unchanged',
        album: freshAlbum,
        etag,
        addedIds: [],
      };
    }

    emitUpdate({
      booth,
      album: freshAlbum,
      addedIds,
      isInitial: !previous,
    });

    return {
      status: 'updated',
      album: freshAlbum,
      etag,
      addedIds,
    };
  })().finally(() => {
    if (inflight.get(booth) === task) {
      inflight.delete(booth);
    }
  });

  if (!forceFresh) {
    inflight.set(booth, task);
  }

  return task;
}
