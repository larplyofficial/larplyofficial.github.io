import { FadeIn } from './FadeIn';
import { Magnet } from './Magnet';
import { LarplyMascot, LarplyWordmark } from './LarplyBrand';
export function HeroSection() {
  return (
    <section
      id="top"
      className="relative h-screen min-h-[680px] flex flex-col justify-between bg-[#0C0C0C] overflow-x-clip overflow-y-hidden"
    >
      {/* Subtle orbital rings & warm radial glow inspired by the Larply film */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        <div
          className="absolute w-[62vw] h-[62vw] max-w-[820px] max-h-[820px] rounded-full opacity-25 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(255, 98, 0, 0.35) 0%, rgba(255, 98, 0, 0.06) 45%, transparent 72%)',
          }}
        />
        <div className="orbital-ring absolute w-[360px] h-[360px] sm:w-[480px] sm:h-[480px] md:w-[620px] md:h-[620px]" />
        <div className="orbital-ring-subtle absolute w-[520px] h-[520px] sm:w-[680px] sm:h-[680px] md:w-[880px] md:h-[880px]" />
        <div className="orbital-ring-subtle absolute w-[700px] h-[700px] sm:w-[920px] sm:h-[920px] md:w-[1160px] md:h-[1160px]" />
      </div>

      {/* Top Bar Contract: Brand wordmark — 4 concise single-line links — 1 primary action */}
      <FadeIn as="header" delay={0} y={-20} className="relative z-20 w-full px-6 md:px-10 pt-6 md:pt-8">
        <div className="flex items-center justify-between gap-8">
          <a
            href="#top"
            className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6200] rounded-sm shrink-0"
            aria-label="Larply home"
          >
            <LarplyWordmark size="sm" />
          </a>

          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-5 sm:gap-8 text-[#D7E2EA] font-medium uppercase tracking-wider text-xs sm:text-sm lg:text-base"
          >
            <a
              href="#about"
              className="hover:opacity-70 transition-opacity duration-200 whitespace-nowrap shrink-0"
            >
              About
            </a>
            <a
              href="#film"
              className="hover:opacity-70 transition-opacity duration-200 whitespace-nowrap shrink-0"
            >
              Film
            </a>
            <a
              href="#features"
              className="hover:opacity-70 transition-opacity duration-200 whitespace-nowrap shrink-0"
            >
              Features
            </a>
            <a
              href="#modules"
              className="hover:opacity-70 transition-opacity duration-200 whitespace-nowrap shrink-0"
            >
              Modules
            </a>
          </nav>
        </div>
      </FadeIn>

      {/* Massive Hero Heading */}
      <div className="relative z-0 px-4 sm:px-6 md:px-10 mt-6 sm:mt-8 md:mt-4 py-2 text-center w-full">
        <FadeIn delay={0.15} y={40}>
          <h1
            className="hero-heading font-black uppercase tracking-tight leading-[0.95] whitespace-nowrap w-full select-none text-center"
            style={{ fontSize: 'clamp(2.1rem, 11.8vw, 13rem)' }}
          >
            Meet larply
          </h1>
        </FadeIn>
      </div>

      {/* Centered Magnetic Mascot Focal Anchor */}
      <div className="absolute left-1/2 -translate-x-1/2 top-[56%] -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-10 md:bottom-8 z-10 pointer-events-auto">
        <FadeIn delay={0.55} y={30}>
          <Magnet
            padding={150}
            strength={3}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
          >
            <LarplyMascot
              className="w-[240px] h-[212px] sm:w-[320px] sm:h-[282px] md:w-[390px] md:h-[344px] lg:w-[440px] lg:h-[388px] drop-shadow-2xl"
              waving={false}
              trackCursor={true}
            />
          </Magnet>
        </FadeIn>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-20 flex items-end justify-between gap-4 px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 mt-auto">
        <FadeIn delay={0.35} y={20}>
          <p
            className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[180px] sm:max-w-[230px] md:max-w-[290px]"
            style={{ fontSize: 'clamp(0.75rem, 1.3vw, 1.3rem)' }}
          >
            Your calm study workspace for notes, tasks, exams, and focus
          </p>
        </FadeIn>

        <FadeIn delay={0.45} y={20}>
          <span className="text-[11px] sm:text-xs text-[#D7E2EA]/60 uppercase tracking-wider text-right block">
            Offline-first · Calm study workspace
          </span>
        </FadeIn>
      </div>
    </section>
  );
}
