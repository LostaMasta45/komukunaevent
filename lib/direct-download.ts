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

export async function fetchMediaBlobDirect({
  originalUrl,
  fallbackApiUrl,
  fallbackBase,
  fallbackExt,
  signal,
}: {
  originalUrl: string;
  fallbackApiUrl: string;
  fallbackBase: string;
  fallbackExt: string;
  signal?: AbortSignal;
}): Promise<{ blob: Blob; filename: string }> {
  // Fetch directly from source CDN (Fotoshare sends Access-Control-Allow-Origin: *)
  // so large photos and 40 MB+ 360 videos bypass serverless origin bandwidth completely.
  if (originalUrl) {
    try {
      const directRes = await fetch(originalUrl, { mode: 'cors', signal });
      if (directRes.ok) {
        const blob = await directRes.blob();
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
  const blob = await response.blob();
  let filename = response.headers.get('content-disposition')?.match(/filename="([^"]+)"/)?.[1];
  if (!filename) {
    filename = `${fallbackBase}.${fallbackExt}`;
  } else if (!filename.includes('.')) {
    filename = `${filename}.${fallbackExt}`;
  }
  return { blob, filename };
}
