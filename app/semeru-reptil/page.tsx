import type { Metadata } from 'next';
import { normalizeBoothKind } from './album-config';
import { SEMERU_REPTIL_EVENT } from './event-config';
import ReptilGallery from './reptil-gallery';

export const metadata: Metadata = {
  title: `${SEMERU_REPTIL_EVENT.title} — ${SEMERU_REPTIL_EVENT.venue} | Komukuna`,
  description: `Galeri Photobooth & Videobooth 360° ${SEMERU_REPTIL_EVENT.title} di ${SEMERU_REPTIL_EVENT.venue}, ${SEMERU_REPTIL_EVENT.location} (${SEMERU_REPTIL_EVENT.dateLabel}, ${SEMERU_REPTIL_EVENT.timeLabel}). Temukan dan simpan foto & videomu.`,
  robots: { index: false, follow: false },
};

export default async function SemeruReptilPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string | string[] }>;
}) {
  const params = await searchParams;
  const rawTab = Array.isArray(params.tab) ? params.tab[0] : params.tab;
  const hasExplicitTab = Boolean(rawTab);
  const initialBooth = normalizeBoothKind(rawTab);

  return <ReptilGallery initialBooth={initialBooth} hasExplicitTab={hasExplicitTab} />;
}
