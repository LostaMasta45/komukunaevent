import { getAlbum } from '@/app/wahyu-novita/album-source';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  try {
    const data = await getAlbum();
    return Response.json(data, {
      headers: {
        'Cache-Control': 'public, max-age=10, s-maxage=30, stale-while-revalidate=60',
        'CDN-Cache-Control': 'public, max-age=30, stale-while-revalidate=60',
        'Cloudflare-CDN-Cache-Control': 'public, max-age=30, stale-while-revalidate=60',
      },
    });
  } catch {
    return Response.json(
      { error: 'Album belum bisa dimuat. Silakan coba lagi.' },
      {
        status: 502,
        headers: {
          'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0',
        },
      }
    );
  }
}

