import type { ReactNode } from 'react';

export default function Marquee({
  children,
  reverse = false,
  durationSec = 36,
  className = '',
}: {
  children: ReactNode;
  reverse?: boolean;
  durationSec?: number;
  className?: string;
}) {
  return (
    <div className={`home-marquee-wrap overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] ${className}`}>
      <div
        className={`home-marquee-track flex w-max gap-5 ${reverse ? 'home-marquee-reverse' : ''}`}
        style={{ animationDuration: `${durationSec}s` }}
      >
        <div className="flex shrink-0 items-center gap-5">{children}</div>
        <div className="flex shrink-0 items-center gap-5" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
