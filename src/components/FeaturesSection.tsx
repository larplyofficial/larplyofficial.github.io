import { Check, Lock, ShieldCheck, UserCheck } from 'lucide-react';
import { FadeIn } from './FadeIn';

const FEATURES = [
  {
    number: '01',
    name: 'Radial Task Dial',
    description:
      'Pin and spin your top tasks right on Home. Keep priorities like Physics revision, lab records, and worksheets a single thumb-flick away.',
  },
  {
    number: '02',
    name: 'Visual Sticky Notes',
    description:
      'Capture formulas, exam notes, and project ideas on a tactile pastel board—then switch into clean, subject-sorted notebooks whenever you need order.',
  },
  {
    number: '03',
    name: 'Timetable & Exams',
    description:
      'Daily, weekly, and monthly class schedules paired with a color-coded exam calendar so upcoming dates never catch you off guard.',
  },
  {
    number: '04',
    name: 'Custom Study Timer',
    description:
      'A built-in circular countdown timer sitting right inside your task planner. Start a 25-minute focus session and lock in without leaving the app.',
  },
  {
    number: '05',
    name: 'Offline-First Privacy',
    description:
      'Every note, task, and schedule stays saved privately on your device with zero clutter. Google Sign-In is available when you want sync—completely optional.',
  },
];

const PILLARS = [
  {
    title: 'Offline-first',
    subtitle: 'Saved privately on device',
    icon: Lock,
  },
  {
    title: 'Distraction-free',
    subtitle: 'One calm workspace',
    icon: ShieldCheck,
  },
  {
    title: 'Google Sign-In',
    subtitle: 'Completely optional',
    icon: UserCheck,
  },
];

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="relative bg-[#FFFFFF] text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
    >
      <div className="max-w-5xl mx-auto">
        <FadeIn delay={0} y={40}>
          <h2
            className="text-[#0C0C0C] font-black uppercase leading-none tracking-tight text-center mb-16 sm:mb-20 md:mb-28 select-none"
            style={{ fontSize: 'clamp(3rem, 12vw, 156px)' }}
          >
            Features
          </h2>
        </FadeIn>

        <div className="border-t border-[rgba(12,12,12,0.15)]">
          {FEATURES.map((feature, index) => (
            <FadeIn
              key={feature.number}
              delay={index * 0.08}
              y={24}
              className="border-b border-[rgba(12,12,12,0.15)] py-8 sm:py-10 md:py-12"
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-10 md:gap-16">
                <span
                  className="font-black leading-none text-[#0C0C0C] tabular-nums shrink-0 sm:w-36 md:w-44"
                  style={{ fontSize: 'clamp(3rem, 9vw, 124px)' }}
                >
                  {feature.number}
                </span>
                <div className="flex-1 min-w-0">
                  <h3
                    className="font-semibold uppercase tracking-tight text-[#0C0C0C] mb-2"
                    style={{ fontSize: 'clamp(1.1rem, 2.2vw, 2rem)' }}
                  >
                    {feature.name}
                  </h3>
                  <p
                    className="font-light leading-relaxed text-[#0C0C0C]/65 max-w-2xl"
                    style={{ fontSize: 'clamp(0.95rem, 1.55vw, 1.25rem)' }}
                  >
                    {feature.description}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Your study space, your way — 3 core trust pillars from the video */}
        <FadeIn delay={0.15} y={24} className="mt-20 sm:mt-24 pb-10 sm:pb-14">
          <p className="text-center text-xs sm:text-sm font-medium uppercase tracking-widest text-[#0C0C0C]/50 mb-8">
            Your study space, your way
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="flex flex-col items-center text-center px-6 py-8 rounded-3xl bg-[#F4F5F7]"
              >
                <div className="w-12 h-12 rounded-full bg-[#FF6200] text-white flex items-center justify-center mb-4">
                  <Check className="w-6 h-6 stroke-[2.8]" />
                </div>
                <h4 className="text-xl font-bold text-[#0C0C0C] tracking-tight">
                  {pillar.title}
                </h4>
                <p className="text-sm text-[#0C0C0C]/60 mt-1">{pillar.subtitle}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
