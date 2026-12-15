'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

type CursorVariant = 'aperture' | 'viewfinder';

export default function CustomCursor({ variant = 'aperture' }: { variant?: CursorVariant }) {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState('');
  const [active, setActive] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, { stiffness: 420, damping: 34, mass: 0.4 });
  const springY = useSpring(mouseY, { stiffness: 420, damping: 34, mass: 0.4 });

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reduced.matches) return;

    setEnabled(true);

    const onMove = (e: PointerEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest<HTMLElement>('[data-cursor]');
      if (cursorEl) {
        setLabel(cursorEl.dataset.cursor || '');
        setActive(true);
      } else {
        const interactive = target?.closest('a, button, [role="button"]');
        setLabel('');
        setActive(Boolean(interactive));
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  const isAperture = variant === 'aperture';

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[90] hidden md:block"
      style={{
        x: springX,
        y: springY,
        opacity: visible ? 1 : 0,
      }}
    >
      <div
        className={`-translate-x-1/2 -translate-y-1/2 flex items-center justify-center transition-[width,height,background-color,border-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
          label
            ? isAperture
              ? 'h-9 px-3.5 rounded-full bg-[#F5F2EB] text-[#09090B] border border-[#F5F2EB] shadow-lg'
              : 'h-9 px-3.5 rounded-sm bg-[#1C1917] text-[#F6F2EA] border border-[#B9976B]/60 shadow-lg'
            : active
              ? isAperture
                ? 'h-10 w-10 rounded-full border border-[#E85C90] bg-[#E85C90]/15'
                : 'h-9 w-9 rounded-full border border-[#8E244D] bg-[#8E244D]/10'
              : isAperture
                ? 'h-6 w-6 rounded-full border border-[#D8C39E]/60 bg-transparent'
                : 'h-3.5 w-3.5 rounded-full bg-[#1C1917]/80'
        }`}
      >
        {label ? (
          <span className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.16em]">
            {label}
          </span>
        ) : isAperture ? (
          <span className="h-1 w-1 rounded-full bg-[#E85C90]" />
        ) : null}
      </div>
    </motion.div>
  );
}
