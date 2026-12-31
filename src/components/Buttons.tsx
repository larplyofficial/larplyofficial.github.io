import type { ReactNode } from 'react';

interface DownloadButtonProps {
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  download?: string;
  label?: string;
  className?: string;
}

export function DownloadButton({
  onClick,
  href,
  target,
  rel,
  download,
  label = 'Download Now',
  className = '',
}: DownloadButtonProps) {
  const classes = `larply-cta-btn inline-flex items-center justify-center rounded-full text-white font-medium uppercase tracking-widest text-xs sm:text-sm md:text-base px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6200] ${className}`;

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        download={download}
        onClick={onClick}
        className={classes}
      >
        {label}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={classes}>
      {label}
    </button>
  );
}

interface GhostActionButtonProps {
  onClick?: () => void;
  children: ReactNode;
  className?: string;
}

export function GhostActionButton({
  onClick,
  children,
  className = '',
}: GhostActionButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest text-xs sm:text-sm md:text-base px-7 py-2.5 sm:px-9 sm:py-3 transition-colors duration-200 hover:bg-[#D7E2EA]/10 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6200] ${className}`}
    >
      {children}
    </button>
  );
}
