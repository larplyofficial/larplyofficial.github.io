import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Calendar,
  Check,
  Pause,
  Pin,
  Play,
  RotateCcw,
  StickyNote,
} from 'lucide-react';
import { FadeIn } from './FadeIn';

/* Interactive Module 01: Radial Task Dial */
const INITIAL_TASKS = [
  { id: 'physics', label: 'Revise Physics Ch. 4', subject: 'Physics', priority: 'High' },
  { id: 'chem', label: 'Chem formulas', subject: 'Chemistry', priority: 'Medium' },
  { id: 'lab', label: 'Lab record', subject: 'Biology', priority: 'High' },
  { id: 'maths', label: 'Maths worksheet', subject: 'Maths', priority: 'Medium' },
  { id: 'essay', label: 'English essay', subject: 'English', priority: 'Low' },
];

function TaskDialInteractive() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [completed, setCompleted] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<'Day' | 'Week' | 'Month'>('Day');

  const activeTask = INITIAL_TASKS[selectedIdx];
  const isDone = completed.includes(activeTask.id);

  const toggleDone = () => {
    setCompleted((prev) =>
      prev.includes(activeTask.id)
        ? prev.filter((id) => id !== activeTask.id)
        : [...prev, activeTask.id],
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
      {/* Left 40% (5 cols) — 2 stacked panels */}
      <div className="lg:col-span-5 flex flex-col gap-4 sm:gap-5">
        <div
          className="rounded-[32px] sm:rounded-[40px] bg-[#14151B] border border-white/10 p-6 flex flex-col justify-center"
          style={{ minHeight: 'clamp(140px, 16vw, 220px)' }}
        >
          <span className="text-xs uppercase tracking-widest text-[#FF6200] font-medium mb-2">
            Pin &amp; Spin
          </span>
          <p className="text-lg sm:text-xl font-medium text-[#F2F4F7] leading-snug">
            Tap any task on the dial to rotate it into focus and mark progress instantly.
          </p>
          <p className="text-xs text-[#D7E2EA]/55 mt-3 tabular-nums">
            {completed.length} of {INITIAL_TASKS.length} completed today
          </p>
        </div>

        <div
          className="rounded-[32px] sm:rounded-[40px] bg-[#14151B] border border-white/10 p-5 sm:p-6 flex flex-col justify-between gap-2 flex-1"
          style={{ minHeight: 'clamp(200px, 22vw, 310px)' }}
        >
          <div className="flex flex-col gap-2">
            {INITIAL_TASKS.map((task, idx) => {
              const selected = idx === selectedIdx;
              const done = completed.includes(task.id);
              return (
                <button
                  key={task.id}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className={`w-full text-left px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-200 flex items-center justify-between cursor-pointer ${
                    selected
                      ? 'bg-[#FF6200] text-white shadow-lg shadow-orange-600/25 scale-[1.01]'
                      : 'bg-white/[0.05] text-[#D7E2EA]/75 hover:bg-white/[0.1]'
                  }`}
                >
                  <span className={done ? 'line-through opacity-75' : ''}>{task.label}</span>
                  <span className="text-[11px] uppercase tracking-wider opacity-80">
                    {done ? 'Done' : task.subject}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right 60% (7 cols) — Interactive Home Preview Frame */}
      <div className="lg:col-span-7 rounded-[32px] sm:rounded-[40px] bg-[#F5F2EC] text-[#111216] p-6 sm:p-8 flex flex-col justify-between min-h-[340px]">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-widest text-black/45 font-medium">
              Task Dial · Home
            </p>
            <h4 className="text-2xl sm:text-3xl font-black tracking-tight mt-0.5">
              {activeTask.label}
            </h4>
          </div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#FF6200] tabular-nums">
            {activeTask.priority} priority
          </span>
        </div>

        {/* Dial graphic */}
        <div className="my-6 rounded-3xl bg-white p-5 sm:p-6 shadow-sm border border-black/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full border-4 border-[#FF6200] flex items-center justify-center bg-[#FFF4EC] shrink-0">
              <Pin className="w-6 h-6 text-[#FF6200]" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-black/45">Pinned Now</p>
              <p className="text-lg font-bold text-[#111216]">{activeTask.subject}</p>
              <p className="text-xs text-black/55">
                {isDone ? 'Completed — great focus.' : 'Ready for your next block.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={toggleDone}
            className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 flex items-center justify-center gap-2 ${
              isDone
                ? 'bg-[#10B981] text-white hover:bg-[#059669]'
                : 'bg-[#111216] text-white hover:bg-[#272933]'
            }`}
          >
            <Check className="w-4 h-4" />
            {isDone ? 'Completed' : 'Mark Done'}
          </button>
        </div>

        {/* Calendar strip + segmented view switch */}
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm font-bold text-[#111216]">December</span>
            <div className="flex items-center gap-1 p-1 bg-black/5 rounded-full">
              {(['Day', 'Week', 'Month'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setViewMode(mode)}
                  className={`px-3.5 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    viewMode === mode
                      ? 'bg-[#111216] text-white'
                      : 'text-black/60 hover:text-black'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-7 gap-2 text-center tabular-nums">
            {[
              { d: 'S', n: 28 },
              { d: 'M', n: 29 },
              { d: 'T', n: 30 },
              { d: 'W', n: 31 },
              { d: 'T', n: 1 },
              { d: 'F', n: 2 },
              { d: 'S', n: 3 },
            ].map((item, i) => (
              <div
                key={`${item.d}-${item.n}`}
                className={`py-2.5 rounded-2xl ${
                  i === 1 ? 'bg-[#111216] text-white' : 'bg-black/[0.04] text-[#111216]'
                }`}
              >
                <div className="text-[10px] opacity-60">{item.d}</div>
                <div className="text-sm font-bold mt-0.5">{item.n}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* Interactive Module 02: Visual Sticky Notes + Organized Notes */
const STICKY_NOTES = [
  {
    title: 'Exam notes',
    body: 'revise ch. 4 tonight',
    bg: '#F7E99E',
    rotate: '-rotate-2',
  },
  {
    title: 'Reminder',
    body: 'library book due Friday',
    bg: '#C6DCF5',
    rotate: 'rotate-1',
  },
  {
    title: 'Ideas',
    body: 'project topic: solar cooker',
    bg: '#C9ECC9',
    rotate: 'rotate-2',
  },
  {
    title: 'Formulas',
    body: 'F = ma · V = IR',
    bg: '#F5C7CE',
    rotate: '-rotate-1',
  },
];

const ORGANIZED_NOTES = [
  { subject: 'Physics: Optics', detail: 'Lenses, mirrors and ray diagrams', color: '#FF6200' },
  { subject: 'History: Revision', detail: 'Key dates for Friday', color: '#4F7DF3' },
  { subject: 'Maths: Integrals', detail: 'Practice set 3', color: '#7C5CFF' },
  { subject: 'Biology: Cells', detail: 'Diagram and short answers', color: '#10B981' },
];

function NotesStudioInteractive() {
  const [mode, setMode] = useState<'sticky' | 'organized'>('sticky');

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
      <div className="lg:col-span-5 flex flex-col gap-4 sm:gap-5">
        <div
          className="rounded-[32px] sm:rounded-[40px] bg-[#14151B] border border-white/10 p-6 flex flex-col justify-between"
          style={{ minHeight: 'clamp(140px, 16vw, 220px)' }}
        >
          <span className="text-xs uppercase tracking-widest text-[#FF6200] font-medium">
            Dual Notes Mode
          </span>
          <div>
            <p className="text-lg sm:text-xl font-medium text-[#F2F4F7] leading-snug mb-4">
              Switch between freeform sticky notes and structured subject notebooks.
            </p>
            <div className="inline-flex items-center gap-1 p-1 rounded-full bg-white/[0.06]">
              <button
                type="button"
                onClick={() => setMode('sticky')}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  mode === 'sticky'
                    ? 'bg-[#FF6200] text-white'
                    : 'text-[#D7E2EA]/70 hover:text-white'
                }`}
              >
                Sticky Notes
              </button>
              <button
                type="button"
                onClick={() => setMode('organized')}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  mode === 'organized'
                    ? 'bg-[#FF6200] text-white'
                    : 'text-[#D7E2EA]/70 hover:text-white'
                }`}
              >
                Organized Notes
              </button>
            </div>
          </div>
        </div>

        <div
          className="rounded-[32px] sm:rounded-[40px] bg-[#F7E99E] text-[#18191D] p-7 flex flex-col justify-between flex-1"
          style={{ minHeight: 'clamp(190px, 21vw, 290px)' }}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-black/50">
              Quick Capture
            </span>
            <StickyNote className="w-4 h-4 text-black/50" />
          </div>
          <div>
            <h4 className="text-3xl font-black tracking-tight">Zero clutter.</h4>
            <p className="text-base text-black/75 mt-2">
              No more 27 unsorted pages. Capture ideas fast and keep them right where you see them.
            </p>
          </div>
        </div>
      </div>

      <div className="lg:col-span-7 rounded-[32px] sm:rounded-[40px] bg-[#14151B] border border-white/10 p-6 sm:p-8 flex flex-col justify-between min-h-[340px]">
        <div className="flex items-center justify-between mb-6">
          <h4 className="text-xl font-bold text-[#F2F4F7]">
            {mode === 'sticky' ? 'Sticky Notes (Pro)' : 'Organized Notes'}
          </h4>
          <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/50">
            {mode === 'sticky' ? 'Visual Board' : '4 Subjects'}
          </span>
        </div>

        {mode === 'sticky' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
            {STICKY_NOTES.map((note) => (
              <div
                key={note.title}
                className={`rounded-2xl p-6 text-[#18191D] flex flex-col justify-between min-h-[145px] transition-transform duration-200 hover:scale-[1.02] hover:rotate-0 ${note.rotate}`}
                style={{ backgroundColor: note.bg }}
              >
                <p className="text-2xl font-extrabold tracking-tight">{note.title}</p>
                <p className="text-sm font-medium text-black/75 mt-3">{note.body}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-3 flex-1 justify-center">
            {ORGANIZED_NOTES.map((note) => (
              <div
                key={note.subject}
                className="rounded-2xl bg-[#1C1E26] border border-white/[0.08] px-5 py-4 flex items-center gap-4"
              >
                <span
                  className="w-10 h-10 rounded-xl shrink-0"
                  style={{ backgroundColor: note.color }}
                />
                <div className="min-w-0">
                  <p className="text-base font-bold text-[#F2F4F7] truncate">{note.subject}</p>
                  <p className="text-sm text-[#D7E2EA]/60 truncate">{note.detail}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* Interactive Module 03: Study Timer + Exams + Calendar */
const EXAMS = [
  { subject: 'Physics', time: 'Mon · 10:00 AM', color: '#FF6200', day: 13 },
  { subject: 'Mathematics', time: 'Wed · 10:00 AM', color: '#4F7DF3', day: 8 },
  { subject: 'Chemistry', time: 'Fri · 1:00 PM', color: '#10B981', day: 22 },
];

function StudyPlannerInteractive() {
  const DEFAULT_SECONDS = 25 * 60;
  const [secondsLeft, setSecondsLeft] = useState(DEFAULT_SECONDS);
  const [running, setRunning] = useState(false);
  const [selectedDay, setSelectedDay] = useState(13);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return DEFAULT_SECONDS;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, DEFAULT_SECONDS]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');
  const circumference = 2 * Math.PI * 52;
  const dashOffset = circumference * (1 - secondsLeft / DEFAULT_SECONDS);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
      <div className="lg:col-span-5 flex flex-col gap-4 sm:gap-5">
        {/* Live Working Timer */}
        <div
          className="rounded-[32px] sm:rounded-[40px] bg-[#14151B] border border-white/10 p-6 flex items-center justify-between gap-4"
          style={{ minHeight: 'clamp(170px, 18vw, 240px)' }}
        >
          <div className="relative w-32 h-32 sm:w-36 sm:h-36 shrink-0 flex items-center justify-center">
            <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
              <circle
                cx="60"
                cy="60"
                r="52"
                stroke="rgba(215,226,234,0.12)"
                strokeWidth="8"
                fill="none"
              />
              <circle
                cx="60"
                cy="60"
                r="52"
                stroke="#FF6200"
                strokeWidth="8"
                fill="none"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute text-center">
              <span className="text-2xl font-bold text-white tabular-nums block leading-none">
                {mins}:{secs}
              </span>
              <span className="text-[11px] text-[#D7E2EA]/55 block mt-1">Lock in</span>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 flex-1">
            <p className="text-xs uppercase tracking-widest text-[#FF6200] font-medium">
              Live Timer
            </p>
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              className="w-full py-2.5 px-4 rounded-full bg-[#FF6200] hover:bg-[#e85900] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white" />}
              {running ? 'Pause' : 'Start Focus'}
            </button>
            <button
              type="button"
              onClick={() => {
                setRunning(false);
                setSecondsLeft(DEFAULT_SECONDS);
              }}
              className="w-full py-2 px-4 rounded-full border border-white/15 hover:bg-white/5 text-[#D7E2EA] text-xs font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>
        </div>

        {/* Exams list */}
        <div className="rounded-[32px] sm:rounded-[40px] bg-[#14151B] border border-white/10 p-6 flex flex-col gap-3 flex-1 justify-center">
          <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/55 font-medium mb-1">
            Upcoming Exams
          </span>
          {EXAMS.map((exam) => {
            const active = selectedDay === exam.day;
            return (
              <button
                key={exam.subject}
                type="button"
                onClick={() => setSelectedDay(exam.day)}
                className={`w-full rounded-2xl px-4 py-3 flex items-center gap-3.5 transition-colors text-left cursor-pointer border ${
                  active
                    ? 'bg-white/[0.08] border-[#FF6200]/60'
                    : 'bg-white/[0.03] border-transparent hover:bg-white/[0.06]'
                }`}
              >
                <span
                  className="w-3 h-3 rounded-full shrink-0"
                  style={{ backgroundColor: exam.color }}
                />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-[#F2F4F7]">{exam.subject}</p>
                  <p className="text-xs text-[#D7E2EA]/60">{exam.time}</p>
                </div>
                <span className="text-xs tabular-nums text-[#D7E2EA]/50">Jan {exam.day}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Calendar View */}
      <div className="lg:col-span-7 rounded-[32px] sm:rounded-[40px] bg-[#14151B] border border-white/10 p-6 sm:p-8 flex flex-col justify-between min-h-[340px]">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#D7E2EA]/50">Calendar</p>
            <h4 className="text-2xl sm:text-3xl font-black text-[#F2F4F7] tracking-tight">
              January 2027
            </h4>
          </div>
          <Calendar className="w-6 h-6 text-[#FF6200]" />
        </div>

        <div className="grid grid-cols-7 gap-2 text-center text-xs uppercase text-[#D7E2EA]/45 mb-2">
          {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((d) => (
            <span key={d}>{d}</span>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-2 text-center tabular-nums flex-1 items-center">
          {/* Offset for Jan 2027 starting on Friday (4 empty slots) */}
          {[0, 1, 2, 3].map((slot) => (
            <span key={`empty-${slot}`} />
          ))}
          {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => {
            const matchedExam = EXAMS.find((e) => e.day === day);
            const isSelected = selectedDay === day;
            return (
              <button
                key={day}
                type="button"
                onClick={() => setSelectedDay(day)}
                className={`aspect-square max-h-12 w-full rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#FF6200] text-white scale-105 shadow-md shadow-orange-600/30'
                    : matchedExam
                      ? 'bg-[#4F7DF3] text-white hover:opacity-90'
                      : 'text-[#D7E2EA]/75 hover:bg-white/[0.08]'
                }`}
              >
                {day}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

interface StackedCardProps {
  index: number;
  totalCards: number;
  number: string;
  category: string;
  name: string;
  children: ReactNode;
}

function StackedModuleCard({
  index,
  totalCards,
  number,
  category,
  name,
  children,
}: StackedCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'start start'],
  });

  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  return (
    <div ref={containerRef} className="min-h-[82vh] md:h-[88vh] flex items-start justify-center py-4">
      <motion.article
        style={{
          scale,
          top: `${index * 26}px`,
        }}
        className="sticky top-20 md:top-24 w-full max-w-6xl rounded-[36px] sm:rounded-[48px] md:rounded-[56px] border-2 border-[#D7E2EA]/80 bg-[#0C0C0C] p-5 sm:p-7 md:p-9 shadow-2xl shadow-black/70"
      >
        <div className="flex items-end gap-4 sm:gap-6 mb-6 sm:mb-8">
          <span
            className="font-black leading-none text-[#F2F4F7] tabular-nums"
            style={{ fontSize: 'clamp(2.5rem, 6.5vw, 84px)' }}
          >
            {number}
          </span>
          <div className="pb-1">
            <p className="text-xs sm:text-sm uppercase tracking-widest text-[#FF6200] font-medium">
              {category}
            </p>
            <h3
              className="font-bold uppercase tracking-tight text-[#F2F4F7] leading-tight"
              style={{ fontSize: 'clamp(1.25rem, 2.8vw, 2.4rem)' }}
            >
              {name}
            </h3>
          </div>
        </div>

        {children}
      </motion.article>
    </div>
  );
}

export function ModulesSection() {
  const modules = [
    {
      number: '01',
      category: 'Home & Priority',
      name: 'Radial Task Dial',
      content: <TaskDialInteractive />,
    },
    {
      number: '02',
      category: 'Sticky & Organized',
      name: 'Notes Studio',
      content: <NotesStudioInteractive />,
    },
    {
      number: '03',
      category: 'Timer & Calendar',
      name: 'Study Planner',
      content: <StudyPlannerInteractive />,
    },
  ];

  return (
    <section
      id="modules"
      className="relative z-10 bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 px-4 sm:px-8 md:px-10 pt-20 sm:pt-28 pb-24"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn delay={0} y={40}>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight text-center mb-12 sm:mb-16 md:mb-20 select-none"
            style={{ fontSize: 'clamp(3rem, 12vw, 156px)' }}
          >
            Modules
          </h2>
        </FadeIn>

        <div className="flex flex-col gap-6 sm:gap-10">
          {modules.map((mod, idx) => (
            <StackedModuleCard
              key={mod.number}
              index={idx}
              totalCards={modules.length}
              number={mod.number}
              category={mod.category}
              name={mod.name}
            >
              {mod.content}
            </StackedModuleCard>
          ))}
        </div>
      </div>
    </section>
  );
}
