import type { Metadata } from 'next';
import { normalizeBoothKind } from './album-config';
import { GRADUATION_EVENT } from './event-config';
import GraduationGallery from './graduation-gallery';

export const metadata: Metadata = {
  title: `${GRADUATION_EVENT.title} — ${GRADUATION_EVENT.institution} | Komukuna`,
  description: `Galeri Photobooth & Videobooth 360° ${GRADUATION_EVENT.title} ${GRADUATION_EVENT.institution}, ${GRADUATION_EVENT.dateLabel} (${GRADUATION_EVENT.location}). Temukan dan simpan foto & videomu.`,
  robots: { index: false, follow: false },
};

export default async function RaudhatulQuranPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string | string[] }>;
}) {
  const params = await searchParams;
  const rawTab = Array.isArray(params.tab) ? params.tab[0] : params.tab;
  const hasExplicitTab = Boolean(rawTab);
  const initialBooth = normalizeBoothKind(rawTab);

  return <GraduationGallery initialBooth={initialBooth} hasExplicitTab={hasExplicitTab} />;
}
