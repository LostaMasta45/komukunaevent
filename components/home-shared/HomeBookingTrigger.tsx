'use client';

import { useState, type ReactNode } from 'react';
import dynamic from 'next/dynamic';
import { buildWhatsAppUrl } from '@/lib/homepage-data';

const LeadCaptureModal = dynamic(
  () => import('@/components/komukuna-event/LeadCaptureModal'),
  { ssr: false },
);

export default function HomeBookingTrigger({
  children,
  className = '',
  cursorLabel = 'BOOK',
  ariaLabel,
  initialService,
  initialPackage,
}: {
  children: ReactNode;
  className?: string;
  cursorLabel?: string;
  ariaLabel?: string;
  initialService?: string;
  initialPackage?: string;
}) {
  const [open, setOpen] = useState(false);

  const handleClick = () => {
    if (initialPackage || initialService) {
      const target = [initialService, initialPackage].filter(Boolean).join(' - ');
      const message = `Halo Komukuna Booth! Saya tertarik dengan layanan ${target}. Boleh cek ketersediaan tanggal dan info lengkapnya?`;
      window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
      return;
    }
    setOpen(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        data-cursor={cursorLabel}
        aria-label={ariaLabel}
        className={className}
      >
        {children}
      </button>
      {open && <LeadCaptureModal isOpen={open} onClose={() => setOpen(false)} />}
    </>
  );
}
