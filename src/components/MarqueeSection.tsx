import { useEffect, useRef, useState } from 'react';
import {
  Calendar,
  Check,
  Clock,
  FileText,
  Layers,
  Lock,
  Pin,
  ShieldCheck,
  StickyNote,
  Timer,
} from 'lucide-react';

interface MarqueeTileData {
  id: string;
  title: string;
  subtitle: string;
  accent: string;
  kind: 'sticky' | 'dial' | 'timer' | 'exam' | 'note' | 'clutter' | 'pillar' | 'calendar';
}

const ROW_ONE_TILES: MarqueeTileData[] = [
  {
    id: 'r1-1',
    title: 'Notes',
    subtitle: '27 unsorted pages → calm',
    accent: '#F59E0B',
    kind: 'clutter',
  },
  {
    id: 'r1-2',
    title: 'Radial Task Dial',
    subtitle: 'Pin & spin top tasks',
    accent: '#FF6200',
    kind: 'dial',
  },
  {
    id: 'r1-3',
    title: 'Exam notes',
    subtitle: 'revise ch. 4 tonight',
    accent: '#F7E99E',
    kind: 'sticky',
  },
  {
    id: 'r1-4',
    title: '25:00',
    subtitle: 'Lock in · Custom timer',
    accent: '#FF6200',
    kind: 'timer',
  },
  {
    id: 'r1-5',
    title: 'Physics',
    subtitle: 'Mon · 10:00 AM',
    accent: '#FF6200',
    kind: 'exam',
  },
  {
    id: 'r1-6',
    title: 'Timetable',
    subtitle: 'Screenshot_041.jpg → live',
    accent: '#10B981',
    kind: 'clutter',
  },
  {
    id: 'r1-7',
    title: 'Formulas',
    subtitle: 'F = ma  ·  V = IR',
    accent: '#F5C7CE',
    kind: 'sticky',
  },
  {
    id: 'r1-8',
    title: 'Offline-first',
    subtitle: 'Saved privately on device',
    accent: '#FF6200',
    kind: 'pillar',
  },
];

const ROW_TWO_TILES: MarqueeTileData[] = [
  {
    id: 'r2-1',
    title: 'Physics: Optics',
    subtitle: 'Lenses, mirrors & ray diagrams',
    accent: '#FF6200',
    kind: 'note',
  },
  {
    id: 'r2-2',
    title: 'January 2027',
    subtitle: 'Classes & exams sorted',
    accent: '#4F7DF3',
    kind: 'calendar',
  },
  {
    id: 'r2-3',
    title: 'Ideas',
    subtitle: 'project topic: solar cooker',
    accent: '#C9ECC9',
    kind: 'sticky',
  },
  {
    id: 'r2-4',
    title: 'Mathematics',
    subtitle: 'Wed · 10:00 AM',
    accent: '#4F7DF3',
    kind: 'exam',
  },
  {
    id: 'r2-5',
    title: 'Tasks',
    subtitle: '14 overdue → clear dial',
    accent: '#4F7DF3',
    kind: 'clutter',
  },
  {
    id: 'r2-6',
    title: 'Reminder',
    subtitle: 'library book due Friday',
    accent: '#C6DCF5',
    kind: 'sticky',
  },
  {
    id: 'r2-7',
    title: 'Distraction-free',
    subtitle: 'One calm workspace',
    accent: '#FF6200',
    kind: 'pillar',
  },
  {
    id: 'r2-8',
    title: 'Chemistry',
    subtitle: 'Fri · 1:00 PM',
    accent: '#10B981',
    kind: 'exam',
  },
];

function MarqueeTile({ tile }: { tile: MarqueeTileData }) {
  if (tile.kind === 'sticky') {
    return (
      <div
        className="w-[300px] sm:w-[360px] md:w-[420px] h-[200px] sm:h-[235px] md:h-[270px] rounded-2xl shrink-0 p-7 flex flex-col justify-between text-[#18191D] relative overflow-hidden"
        style={{ backgroundColor: tile.accent }}
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-black/50">
            Sticky Note
          </span>
          <Pin className="w-4 h-4 text-black/45" />
        </div>
        <div>
          <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight tracking-tight">
            {tile.title}
          </h3>
          <p className="text-base sm:text-lg font-normal text-black/75 mt-2">{tile.subtitle}</p>
        </div>
      </div>
    );
  }

  if (tile.kind === 'timer') {
    return (
      <div className="w-[300px] sm:w-[360px] md:w-[420px] h-[200px] sm:h-[235px] md:h-[270px] rounded-2xl shrink-0 bg-[#14151A] border border-white/10 p-6 flex items-center justify-between gap-4 relative overflow-hidden">
        <div className="relative w-32 h-32 sm:w-36 sm:h-36 shrink-0 flex items-center justify-center">
          <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
            <circle cx="60" cy="60" r="50" stroke="rgba(215,226,234,0.12)" strokeWidth="10" fill="none" />
            <circle
              cx="60"
              cy="60"
              r="50"
              stroke="#FF6200"
              strokeWidth="10"
              fill="none"
              strokeDasharray="314"
              strokeDashoffset="48"
              strokeLinecap="round"
            />
          </svg>
          <span className="absolute text-2xl sm:text-3xl font-bold text-white tabular-nums">
            {tile.title}
          </span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 text-[#FF6200] text-xs uppercase tracking-wider font-medium mb-1">
            <Timer className="w-3.5 h-3.5" />
            Focus Mode
          </div>
          <p className="text-lg sm:text-xl font-semibold text-[#F2F4F7] leading-snug">
            Built-in study timer
          </p>
          <p className="text-sm text-[#D7E2EA]/60 mt-1">Lock in without leaving your plan.</p>
        </div>
      </div>
    );
  }

  if (tile.kind === 'dial') {
    return (
      <div className="w-[300px] sm:w-[360px] md:w-[420px] h-[200px] sm:h-[235px] md:h-[270px] rounded-2xl shrink-0 bg-[#14151A] border border-white/10 p-6 flex flex-col justify-between relative overflow-hidden">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium uppercase tracking-wider text-[#FF6200]">
            Home Dial
          </span>
          <Layers className="w-4 h-4 text-[#D7E2EA]/50" />
        </div>
        <div className="space-y-2 my-2">
          <div className="px-4 py-1.5 rounded-full bg-white/5 text-[#D7E2EA]/45 text-xs w-4/5 truncate">
            Chem formulas
          </div>
          <div className="px-4 py-2.5 rounded-full bg-[#FF6200] text-white text-sm font-semibold flex items-center justify-between shadow-lg shadow-orange-600/25">
            <span>Revise Physics Ch. 4</span>
            <Check className="w-4 h-4 shrink-0" />
          </div>
          <div className="px-4 py-1.5 rounded-full bg-white/5 text-[#D7E2EA]/45 text-xs w-3/4 truncate">
            Maths worksheet
          </div>
        </div>
        <p className="text-sm text-[#D7E2EA]/60">{tile.subtitle}</p>
      </div>
    );
  }

  if (tile.kind === 'calendar') {
    return (
      <div className="w-[300px] sm:w-[360px] md:w-[420px] h-[200px] sm:h-[235px] md:h-[270px] rounded-2xl shrink-0 bg-[#14151A] border border-white/10 p-6 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-[#F2F4F7]">{tile.title}</span>
          <Calendar className="w-4 h-4 text-[#D7E2EA]/55" />
        </div>
        <div className="grid grid-cols-7 gap-1.5 text-center text-xs tabular-nums">
          {[6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26].map(
            (day) => (
              <span
                key={day}
                className={`py-1.5 rounded-md font-medium ${
                  day === 13
                    ? 'bg-[#FF6200] text-white'
                    : day === 8 || day === 22
                      ? 'bg-[#4F7DF3] text-white'
                      : 'text-[#D7E2EA]/65 bg-white/[0.03]'
                }`}
              >
                {day}
              </span>
            ),
          )}
        </div>
        <p className="text-xs text-[#D7E2EA]/55">{tile.subtitle}</p>
      </div>
    );
  }

  if (tile.kind === 'pillar') {
    return (
      <div className="w-[300px] sm:w-[360px] md:w-[420px] h-[200px] sm:h-[235px] md:h-[270px] rounded-2xl shrink-0 bg-[#181920] border border-[#FF6200]/25 p-7 flex flex-col items-center justify-center text-center">
        <div className="w-14 h-14 rounded-full bg-[#FF6200] flex items-center justify-center text-white mb-4 shadow-lg shadow-orange-600/25">
          {tile.title === 'Offline-first' ? (
            <Lock className="w-6 h-6" />
          ) : (
            <ShieldCheck className="w-6 h-6" />
          )}
        </div>
        <h3 className="text-2xl font-bold text-[#F2F4F7] tracking-tight">{tile.title}</h3>
        <p className="text-sm text-[#D7E2EA]/65 mt-1">{tile.subtitle}</p>
      </div>
    );
  }

  const Icon =
    tile.kind === 'note' ? FileText : tile.kind === 'exam' ? Clock : StickyNote;

  return (
    <div className="w-[300px] sm:w-[360px] md:w-[420px] h-[200px] sm:h-[235px] md:h-[270px] rounded-2xl shrink-0 bg-[#14151A] border border-white/10 p-7 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ backgroundColor: tile.accent }}
        >
          <Icon className="w-5 h-5 text-white" />
        </div>
        <span className="text-xs font-medium uppercase tracking-wider text-[#D7E2EA]/45">
          {tile.kind === 'exam' ? 'Exam' : tile.kind === 'note' ? 'Notebook' : 'Replaced App'}
        </span>
      </div>
      <div>
        <h3 className="text-2xl sm:text-3xl font-bold text-[#F2F4F7] tracking-tight">
          {tile.title}
        </h3>
        <p className="text-sm sm:text-base text-[#D7E2EA]/65 mt-1.5">{tile.subtitle}</p>
      </div>
    </div>
  );
}

export function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    const handleScroll = () => {
      if (!sectionRef.current) return;
      const sectionTop = sectionRef.current.getBoundingClientRect().top + window.scrollY;
      const computed = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      setOffset(computed);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const row1 = [...ROW_ONE_TILES, ...ROW_ONE_TILES, ...ROW_ONE_TILES];
  const row2 = [...ROW_TWO_TILES, ...ROW_TWO_TILES, ...ROW_TWO_TILES];

  return (
    <section
      ref={sectionRef}
      aria-label="Larply study screens preview"
      className="bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden"
    >
      <div className="flex flex-col gap-3">
        {/* Row 1 moves RIGHT on scroll */}
        <div
          className="flex gap-3 w-max"
          style={{
            transform: `translate3d(${offset - 280}px, 0, 0)`,
            willChange: 'transform',
          }}
        >
          {row1.map((tile, idx) => (
            <MarqueeTile key={`${tile.id}-${idx}`} tile={tile} />
          ))}
        </div>

        {/* Row 2 moves LEFT on scroll */}
        <div
          className="flex gap-3 w-max"
          style={{
            transform: `translate3d(${-(offset - 120)}px, 0, 0)`,
            willChange: 'transform',
          }}
        >
          {row2.map((tile, idx) => (
            <MarqueeTile key={`${tile.id}-${idx}`} tile={tile} />
          ))}
        </div>
      </div>
    </section>
  );
}
