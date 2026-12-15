'use client';

import { useState, type ReactNode } from 'react';
import dynamic from 'next/dynamic';

const LeadCaptureModal = dynamic(
  () => import('@/components/komukuna-event/LeadCaptureModal'),
  { ssr: false },
);

export default function HomeBookingTrigger({
  children,
  className = '',
  cursorLabel = 'BOOK',
  ariaLabel,
}: {
  children: ReactNode;
  className?: string;
  cursorLabel?: string;
  ariaLabel?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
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
