import { normalizeBoothKind } from '@/app/raudhatul-quran/album-config';
import { getAlbum } from '@/app/raudhatul-quran/album-source';
import { createSessionZip } from '@/app/raudhatul-quran/session-zip';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const revalidate = 0;

function filename(original: string, fallback: string) {
  return new URL(original).pathname.split('/').pop()?.replace(/[^a-zA-Z0-9._-]/g, '_') || fallback;
}

async function getOriginal(url: string, timeoutMs = 45000) {
  const response = await fetch(url, { signal: AbortSignal.timeout(timeoutMs) });
  if (!response.ok || !response.body) throw new Error('File tidak tersedia.');
  const type = response.headers.get('content-type') ?? 'application/octet-stream';
  if (!type.startsWith('image/') && !type.startsWith('video/') && type !== 'application/octet-stream') {
    throw new Error('Format tidak didukung.');
  }
  const contentLength = response.headers.get('content-length');
  return { response, type, contentLength };
}

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const booth = normalizeBoothKind(params.get('type'));
  const id = params.get('id');

  try {
    let photo = (await getAlbum(booth)).photos.find((item) => item.id === id);
    if (!photo && id) {
      photo = (await getAlbum(booth, { forceFresh: true })).photos.find((item) => item.id === id);
    }
    if (!photo) return Response.json({ error: 'Berkas tidak ditemukan.' }, { status: 404 });

    if (params.get('all') === '1') {
      if (!photo.sessionComplete) {
        return Response.json(
          { error: 'Isi sesi belum lengkap. Silakan unduh berkas yang sudah tersedia satu per satu.' },
          { status: 409 },
        );
      }
      const files: { name: string; data: Buffer }[] = [];
      let totalBytes = 0;
      for (const [index, item] of photo.items.entries()) {
        const { response } = await getOriginal(item.original, 60000);
        const reader = response.body!.getReader();
        const chunks: Buffer[] = [];
        try {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            totalBytes += value.byteLength;
            if (totalBytes > 160 * 1024 * 1024) throw new Error('Sesi terlalu besar.');
            chunks.push(Buffer.from(value));
          }
        } finally {
          await reader.cancel();
        }
        files.push({
          name: `${String(index + 1).padStart(2, '0')}-${filename(item.original, item.id)}`,
          data: Buffer.concat(chunks),
        });
      }
      const zip = createSessionZip(files);
      return new Response(new Uint8Array(zip), {
        headers: {
          'Content-Type': 'application/zip',
          'Content-Disposition': `attachment; filename="Komukuna-RaudhatulQuran-Sesi-${photo.id}.zip"`,
          'Cache-Control': 'private, no-store',
          'X-Content-Type-Options': 'nosniff',
        },
      });
    }

    const itemId = params.get('item');
    const item = itemId
      ? photo.items.find((entry) => entry.id === itemId)
      : photo.items.find((entry) => entry.id === photo.id) ?? photo.items[0];
    if (!item) return Response.json({ error: 'Berkas tidak ditemukan dalam sesi ini.' }, { status: 404 });

    const { response, type, contentLength } = await getOriginal(
      item.original,
      item.type === 'video' ? 90000 : 45000,
    );

    const headers: Record<string, string> = {
      'Content-Type': type,
      'Content-Disposition': `attachment; filename="${filename(item.original, item.id)}"`,
      'Cache-Control': 'private, no-store',
      'X-Content-Type-Options': 'nosniff',
    };
    if (contentLength) headers['Content-Length'] = contentLength;

    return new Response(response.body, { headers });
  } catch {
    return Response.json({ error: 'Unduhan belum berhasil. Silakan coba lagi.' }, { status: 502 });
  }
}
