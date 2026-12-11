import { normalizeBoothKind } from '@/app/raudhatul-quran/album-config';
import { getAlbumSnapshot } from '@/app/raudhatul-quran/album-source';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const revalidate = 0;

function matchesEtag(headerValue: string | null, etag: string): boolean {
  if (!headerValue) return false;
  const normalize = (value: string) => value.trim().replace(/^W\//, '');
  const target = normalize(etag);
  return headerValue.split(',').some((candidate) => {
    const trimmed = candidate.trim();
    return trimmed === '*' || normalize(trimmed) === target;
  });
}

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const booth = normalizeBoothKind(params.get('type'));
  const forceFresh = params.get('fresh') === '1';

  try {
    const snapshot = await getAlbumSnapshot(booth, { forceFresh });
    const baseHeaders = {
      ETag: snapshot.etag,
      'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0',
      Pragma: 'no-cache',
      Expires: '0',
      'Surrogate-Control': 'no-store',
      'X-Album-Updated-At': String(snapshot.fetchedAt),
    };

    if (!forceFresh && matchesEtag(request.headers.get('if-none-match'), snapshot.etag)) {
      return new Response(null, {
        status: 304,
        headers: baseHeaders,
      });
    }

    return Response.json(snapshot.data, { headers: baseHeaders });
  } catch {
    return Response.json(
      { error: 'Album belum bisa dimuat. Silakan coba lagi.' },
      {
        status: 502,
        headers: {
          'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0',
        },
      },
    );
  }
}
