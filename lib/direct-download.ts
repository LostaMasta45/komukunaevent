'use client';

function extractFilenameFromUrl(url: string, fallbackBase: string, fallbackExt: string): string {
  try {
    const raw = new URL(url).pathname.split('/').pop();
    const cleaned = raw?.replace(/[^a-zA-Z0-9._-]/g, '_');
    if (cleaned && cleaned.includes('.')) return cleaned;
    if (cleaned) return `${cleaned}.${fallbackExt}`;
  } catch {
    /* Fall back to generated filename. */
  }
  return `${fallbackBase}.${fallbackExt}`;
}

export type DownloadByteProgress = {
  loaded: number;
  total: number;
  percent: number | null;
};

async function readResponseBlobWithProgress(
  response: Response,
  expectedSize: number | undefined,
  onProgress?: (progress: DownloadByteProgress) => void,
): Promise<Blob> {
  if (!onProgress || !response.body) {
    return response.blob();
  }

  const headerLength = Number(response.headers.get('content-length') ?? 0);
  const total =
    Number.isFinite(headerLength) && headerLength > 0
      ? headerLength
      : expectedSize && expectedSize > 0
        ? expectedSize
        : 0;

  const reader = response.body.getReader();
  const chunks: BlobPart[] = [];
  let loaded = 0;
  let lastEmit = 0;

  onProgress({ loaded: 0, total, percent: total > 0 ? 0 : null });

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (value) {
        const copy = new Uint8Array(value.byteLength);
        copy.set(value);
        chunks.push(copy);
        loaded += value.byteLength;
        const now = performance.now();
        if (now - lastEmit >= 65) {
          lastEmit = now;
          const percent = total > 0 ? Math.min(99, Math.round((loaded / total) * 100)) : null;
          onProgress({ loaded, total, percent });
        }
      }
    }
  } finally {
    reader.releaseLock();
  }

  const finalTotal = total > 0 ? Math.max(total, loaded) : loaded;
  onProgress({ loaded, total: finalTotal, percent: 100 });
  const contentType = response.headers.get('content-type') || 'application/octet-stream';
  return new Blob(chunks, { type: contentType });
}

export async function fetchMediaBlobDirect({
  originalUrl,
  fallbackApiUrl,
  fallbackBase,
  fallbackExt,
  expectedSize,
  onProgress,
  signal,
}: {
  originalUrl: string;
  fallbackApiUrl: string;
  fallbackBase: string;
  fallbackExt: string;
  expectedSize?: number;
  onProgress?: (progress: DownloadByteProgress) => void;
  signal?: AbortSignal;
}): Promise<{ blob: Blob; filename: string }> {
  // Fetch directly from source CDN (Fotoshare sends Access-Control-Allow-Origin: *)
  // so large photos and 40 MB+ 360 videos bypass origin bandwidth completely.
  if (originalUrl) {
    try {
      const directRes = await fetch(originalUrl, { mode: 'cors', signal });
      if (directRes.ok) {
        const blob = await readResponseBlobWithProgress(directRes, expectedSize, onProgress);
        const filename = extractFilenameFromUrl(originalUrl, fallbackBase, fallbackExt);
        return { blob, filename };
      }
    } catch (err) {
      if (signal?.aborted) throw err;
      // Fall back to server proxy only if direct CDN fetch is unavailable or blocked.
    }
  }

  const response = await fetch(fallbackApiUrl, { signal });
  if (!response.ok) {
    const failure = await response.json().catch(() => null);
    throw new Error(failure?.error ?? 'Gagal mengunduh berkas.');
  }
  const blob = await readResponseBlobWithProgress(response, expectedSize, onProgress);
  let filename = response.headers.get('content-disposition')?.match(/filename="([^"]+)"/)?.[1];
  if (!filename) {
    filename = `${fallbackBase}.${fallbackExt}`;
  } else if (!filename.includes('.')) {
    filename = `${filename}.${fallbackExt}`;
  }
  return { blob, filename };
}
