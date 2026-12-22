import { COMPANY } from '../data/content';

interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'lg';
}

export function BrandLogo({ className = '', size = 'sm' }: BrandLogoProps) {
  if (size === 'lg') {
    return (
      <span className={`inline-flex items-center select-none shrink-0 ${className}`}>
        <img
          src={COMPANY.logoUrl}
          alt="Logo Hermes Eletric"
          width={116}
          height={116}
          decoding="async"
          className="h-24 w-24 sm:h-28 sm:w-28 rounded-2xl object-cover object-center ring-1 ring-sky-400/35 shadow-[0_14px_40px_rgba(11,94,215,0.28)]"
        />
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2.5 sm:gap-3 select-none whitespace-nowrap shrink-0 ${className}`}>
      <img
        src={COMPANY.logoUrl}
        alt="Logo Hermes Eletric"
        width={42}
        height={42}
        decoding="async"
        className="h-10 w-10 sm:h-11 sm:w-11 shrink-0 rounded-xl object-cover object-center ring-1 ring-sky-400/40 shadow-[0_6px_18px_rgba(11,94,215,0.3)]"
      />
      <span className="font-display font-extrabold tracking-[-0.02em] text-white text-[15px] sm:text-base leading-none whitespace-nowrap shrink-0">
        HERMES <span className="text-sky-400">ELETRIC</span>
      </span>
    </span>
  );
}

