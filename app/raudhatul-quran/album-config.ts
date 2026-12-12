export type BoothKind = 'photobooth' | 'videobooth';

export const ALBUM_URLS: Record<BoothKind, string> = {
  photobooth: 'https://fotoshare.co/e/GbNhlAt-26JAa2tvO8ERW',
  videobooth: 'https://fotoshare.co/e/oDctky3dWF5MT2FB6_hzx',
};

export function getAlbumEmbedUrl(kind: BoothKind): string {
  const url = ALBUM_URLS[kind];
  return url ? `${url}${url.includes('?') ? '&' : '?'}embed=1` : '';
}

export function normalizeBoothKind(value: string | null | undefined): BoothKind {
  const normalized = (value ?? '').trim().toLowerCase();
  if (normalized === 'videobooth' || normalized === 'video' || normalized === '360') {
    return 'videobooth';
  }
  return 'photobooth';
}

export type SessionMedia = {
  id: string;
  thumbnail: string;
  preview: string;
  original: string;
  sourceUrl: string;
  type: 'image' | 'gif' | 'video';
  label: string;
  width?: number;
  height?: number;
  fileSize?: number;
};

export type AlbumPhoto = {
  id: string;
  thumbnail: string;
  preview: string;
  original: string;
  sourceUrl: string;
  mediaType: 'image' | 'gif' | 'video';
  width?: number;
  height?: number;
  fileSize?: number;
  hasSession: boolean;
  items: SessionMedia[];
  sessionComplete: boolean;
};

export type AlbumData = {
  booth: BoothKind;
  title: string;
  photos: AlbumPhoto[];
};
