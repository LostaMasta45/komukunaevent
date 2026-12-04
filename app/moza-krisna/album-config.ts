// Tambahkan link Fotoshare Moza & Krisna di sini saat sudah tersedia.
export const ALBUM_URL: string = '';
export const ALBUM_EMBED_URL = ALBUM_URL ? `${ALBUM_URL}?embed=1` : '';

export type SessionMedia = {
  id: string;
  thumbnail: string;
  preview: string;
  original: string;
  sourceUrl: string;
  type: 'image' | 'gif' | 'video';
  label: string;
};

export type AlbumPhoto = {
  id: string;
  thumbnail: string;
  preview: string;
  original: string;
  sourceUrl: string;
  hasSession: boolean;
  items: SessionMedia[];
  sessionComplete: boolean;
};

export type AlbumData = { title: string; photos: AlbumPhoto[] };
