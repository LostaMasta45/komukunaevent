export type BoothKind = 'photobooth' | 'videobooth';

export const ALBUM_SOURCE_URLS: Record<BoothKind, readonly string[]> = {
  photobooth: [
    'https://fotoshare.co/e/BHE8RrhtvaPKXf9ZQXP7Z',
    'https://fotoshare.co/e/enTfE71XFLgu9Rjxj83XC',
  ],
  videobooth: [
    'https://fotoshare.co/e/p90o1ZN_Wq7MIuNv3gWBb',
    'https://fotoshare.co/e/deW49nDKCOCDRXYJFjSXj',
  ],
};

export const ALBUM_URLS: Record<BoothKind, string> = {
  photobooth: ALBUM_SOURCE_URLS.photobooth[0] ?? '',
  videobooth: ALBUM_SOURCE_URLS.videobooth[0] ?? '',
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
