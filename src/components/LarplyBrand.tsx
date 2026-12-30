import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface LarplyMascotProps {
  className?: string;
  waving?: boolean;
  trackCursor?: boolean;
}

function createStarburstPath(
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  points: number,
): string {
  const step = Math.PI / points;
  let path = '';

  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = i * step - Math.PI / 2;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;

    const prevAngle = (i - 0.5) * step - Math.PI / 2;
    const midR = (outerR + innerR) / 2;
    const ctrlX = cx + Math.cos(prevAngle) * (i % 2 === 0 ? midR * 1.03 : midR * 0.98);
    const ctrlY = cy + Math.sin(prevAngle) * (i % 2 === 0 ? midR * 1.03 : midR * 0.98);

    if (i === 0) {
      path = `M ${x.toFixed(2)} ${y.toFixed(2)}`;
    } else {
      path += ` Q ${ctrlX.toFixed(2)} ${ctrlY.toFixed(2)} ${x.toFixed(2)} ${y.toFixed(2)}`;
    }
  }

  const closeAngle = (points * 2 - 0.5) * step - Math.PI / 2;
  const startAngle = -Math.PI / 2;
  const midR = (outerR + innerR) / 2;
  const ctrlX = cx + Math.cos(closeAngle) * midR * 1.03;
  const ctrlY = cy + Math.sin(closeAngle) * midR * 1.03;
  const sx = cx + Math.cos(startAngle) * outerR;
  const sy = cy + Math.sin(startAngle) * outerR;
  path += ` Q ${ctrlX.toFixed(2)} ${ctrlY.toFixed(2)} ${sx.toFixed(2)} ${sy.toFixed(2)} Z`;

  return path;
}

const STARBURST_PATH = createStarburstPath(150, 150, 118, 99, 18);

export function LarplyMascot({
  className = 'w-64 h-64',
  waving = false,
  trackCursor = true,
}: LarplyMascotProps) {
  const [pupilOffset, setPupilOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (!trackCursor) return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    const handleMove = (e: MouseEvent) => {
      const normX = (e.clientX / window.innerWidth - 0.5) * 2;
      const normY = (e.clientY / window.innerHeight - 0.5) * 2;
      setPupilOffset({
        x: Math.max(-7, Math.min(7, normX * 7)),
        y: Math.max(-8, Math.min(8, normY * 8)),
      });
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [trackCursor]);

  return (
    <svg
      viewBox="0 0 340 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Larply smiling orange starburst mascot"
    >
      <defs>
        <radialGradient id="larplyBodyGrad" cx="40%" cy="32%" r="72%">
          <stop offset="0%" stopColor="#FF8224" />
          <stop offset="60%" stopColor="#FF6200" />
          <stop offset="100%" stopColor="#E65000" />
        </radialGradient>
        <filter id="larplyGlow" x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="14" stdDeviation="20" floodColor="#FF6200" floodOpacity="0.28" />
        </filter>
      </defs>

      {waving && (
        <motion.g
          style={{ originX: '240px', originY: '165px' }}
          animate={{ rotate: [0, -14, 10, -12, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, repeatDelay: 1.8, ease: 'easeInOut' }}
        >
          <path
            d="M236 162 L288 118"
            stroke="#FF6200"
            strokeWidth="22"
            strokeLinecap="round"
          />
          <circle cx="294" cy="112" r="24" fill="#FF6D14" />
        </motion.g>
      )}

      <g filter="url(#larplyGlow)">
        <path d={STARBURST_PATH} fill="url(#larplyBodyGrad)" />
      </g>

      {/* Left Eye */}
      <ellipse cx="122" cy="126" rx="22" ry="30" fill="#FFFFFF" />
      <motion.ellipse
        cx={122 + pupilOffset.x}
        cy={128 + pupilOffset.y}
        rx="11"
        ry="15"
        fill="#0E0E10"
        animate={{ scaleY: [1, 1, 0.1, 1] }}
        transition={{ duration: 5.5, times: [0, 0.92, 0.95, 1], repeat: Infinity }}
      />
      <circle
        cx={126 + pupilOffset.x * 0.6}
        cy={120 + pupilOffset.y * 0.6}
        r="3.2"
        fill="#FFFFFF"
        opacity="0.9"
      />

      {/* Right Eye */}
      <ellipse cx="178" cy="126" rx="22" ry="30" fill="#FFFFFF" />
      <motion.ellipse
        cx={178 + pupilOffset.x}
        cy={128 + pupilOffset.y}
        rx="11"
        ry="15"
        fill="#0E0E10"
        animate={{ scaleY: [1, 1, 0.1, 1] }}
        transition={{ duration: 5.5, times: [0, 0.92, 0.95, 1], repeat: Infinity }}
      />
      <circle
        cx={182 + pupilOffset.x * 0.6}
        cy={120 + pupilOffset.y * 0.6}
        r="3.2"
        fill="#FFFFFF"
        opacity="0.9"
      />

      {/* Smile */}
      <path
        d="M112 184 Q150 220 190 182"
        stroke="#0E0E10"
        strokeWidth="9.5"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

interface LarplyWordmarkProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function LarplyWordmark({ className = '', size = 'md' }: LarplyWordmarkProps) {
  const dims =
    size === 'lg'
      ? { icon: 'w-12 h-12 sm:w-14 sm:h-14', text: 'text-5xl sm:text-6xl' }
      : size === 'sm'
        ? { icon: 'w-6 h-6', text: 'text-xl md:text-2xl' }
        : { icon: 'w-9 h-9', text: 'text-3xl sm:text-4xl' };

  return (
    <span className={`inline-flex items-center gap-1.5 select-none whitespace-nowrap shrink-0 ${className}`}>
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={dims.icon}
        aria-hidden="true"
      >
        {/* Stylized rocket/nib L emblem matching the video */}
        <path
          d="M52 10C38 14 26 26 19 42L12 52L27 48C39 42 48 28 52 10Z"
          fill="#FF6200"
        />
        <path d="M18 46L34 26C38 21 43 17 48 14L27 48H18Z" fill="#FF8C3B" opacity="0.6" />
        <path d="M14 54H54L49 46H22L14 54Z" fill="#FF6200" />
        <path d="M35 23L42 16L45 20L38 27L35 23Z" fill="#3B82F6" opacity="0.85" />
      </svg>
      <span
        className={`${dims.text} font-black italic tracking-tight leading-none text-[#FF6200]`}
      >
        arply
      </span>
    </span>
  );
}
