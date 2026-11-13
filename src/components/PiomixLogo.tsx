import { useState } from 'react';
import { PIOMIX_LOGO_SRC } from '../data/community';

interface PiomixEmblemProps {
  sizeClass?: string;
  className?: string;
  priority?: boolean;
}

export function PiomixEmblem({
  sizeClass = 'w-10 h-10',
  className = '',
  priority = false,
}: PiomixEmblemProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <div
        className={`${sizeClass} rounded-full bg-[#0B1220] border border-[#00D9FF]/50 flex items-center justify-center shrink-0 select-none ${className}`}
        aria-label="PIOMIX – TECH ENTHUSIASTS emblem"
      >
        <span className="font-display font-bold text-[#00D9FF] text-sm tracking-tight">
          P
        </span>
      </div>
    );
  }

  return (
    <img
      src={PIOMIX_LOGO_SRC}
      alt="PIOMIX – TECH ENTHUSIASTS Official Logo"
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      onError={() => setImgFailed(true)}
      className={`${sizeClass} aspect-square rounded-full object-cover shrink-0 select-none ${className}`}
    />
  );
}

interface BrandLockupProps {
  compact?: boolean;
}

export function BrandLockup({ compact = false }: BrandLockupProps) {
  return (
    <a
      href="#home"
      className="inline-flex items-center gap-3 group shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF] rounded-lg py-1"
      aria-label="PIOMIX – TECH ENTHUSIASTS Home"
    >
      <PiomixEmblem
        sizeClass={compact ? 'w-9 h-9' : 'w-11 h-11'}
        priority
        className="ring-1 ring-[#00D9FF]/30 transition-transform duration-200 group-hover:scale-[1.03]"
      />
      <span className="flex flex-col leading-none whitespace-nowrap shrink-0">
        <span className="font-display font-bold text-[15px] sm:text-base tracking-[0.14em] text-[#F4F7FC]">
          PIOMIX
        </span>
        <span className="font-sans font-medium text-[9px] sm:text-[10px] tracking-[0.22em] text-[#929BAE] mt-1">
          TECH ENTHUSIASTS
        </span>
      </span>
    </a>
  );
}
