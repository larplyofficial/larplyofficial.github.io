import { AndroidInstallGuide } from './AndroidInstallGuide';
import { DownloadButton } from './Buttons';
import { FadeIn } from './FadeIn';
import { LarplyMascot, LarplyWordmark } from './LarplyBrand';
import { Magnet } from './Magnet';

const LARPLY_APK_URL =
  'https://github.com/larplyofficial/Larply/releases/download/v1.0.0/larply.apk';

export function FooterSection() {
  return (
    <footer
      id="download"
      className="relative bg-[#0C0C0C] px-6 md:px-10 pt-20 sm:pt-28 pb-10 overflow-x-clip border-t border-white/[0.08]"
    >
      {/* Subtle orbital glow behind closing CTA */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        <div
          className="absolute w-[65vw] h-[65vw] max-w-[820px] max-h-[820px] rounded-full opacity-20 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(255, 98, 0, 0.35) 0%, rgba(255, 98, 0, 0.05) 48%, transparent 72%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-14 lg:gap-16 py-10 sm:py-16">
          {/* Left: Mascot + Brand + Single Download Now CTA */}
          <FadeIn
            delay={0.1}
            y={24}
            className="flex flex-col items-center lg:items-start text-center lg:text-left gap-5 max-w-xl"
          >
            <Magnet padding={80} strength={4}>
              <LarplyMascot
                className="w-[150px] h-[132px] sm:w-[190px] sm:h-[168px]"
                waving={true}
                trackCursor={true}
              />
            </Magnet>

            <LarplyWordmark size="lg" />

            <h2
              className="font-black text-[#F2F4F7] tracking-tight leading-[1.02] text-balance"
              style={{ fontSize: 'clamp(2.25rem, 5vw, 4.1rem)' }}
            >
              Study smarter,
              <br />
              stay <span className="hero-heading-orange">calm.</span>
            </h2>

            <p className="text-sm sm:text-base text-[#D7E2EA]/65 max-w-md leading-relaxed">
              Follow the quick guide beside this to install <span className="text-white font-medium">Larply.apk</span> directly on your Android phone in under a minute.
            </p>

            <div className="pt-2 flex flex-col items-center lg:items-start gap-2.5">
              <DownloadButton
                href={LARPLY_APK_URL}
                rel="noopener noreferrer"
                download="larply.apk"
                label="Download Now"
              />
              <span className="text-sm text-[#D7E2EA]/60">
                Available on Android · v1.0.0 APK
              </span>
            </div>
          </FadeIn>

          {/* Right: Animated Android Direct Download Guide */}
          <FadeIn delay={0.2} y={30} className="shrink-0 flex justify-center w-full lg:w-auto">
            <AndroidInstallGuide />
          </FadeIn>
        </div>

        <div className="pt-8 border-t border-white/[0.08] flex flex-col md:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-[#D7E2EA]/55">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
            <p>© 2026 Larply. Offline-first study workspace.</p>
            <span className="hidden sm:inline text-white/20" aria-hidden="true">·</span>
            <p>
              Feedback:{' '}
              <a
                href="mailto:larplyofficial@gmail.com"
                className="text-[#FF8533] hover:text-[#FFA366] underline underline-offset-4 transition-colors"
              >
                larplyofficial@gmail.com
              </a>
            </p>
          </div>
          <div className="flex items-center gap-6">
            <a href="#about" className="hover:text-[#F2F4F7] transition-colors">
              About
            </a>
            <a href="#film" className="hover:text-[#F2F4F7] transition-colors">
              Film
            </a>
            <a href="#features" className="hover:text-[#F2F4F7] transition-colors">
              Features
            </a>
            <a href="#modules" className="hover:text-[#F2F4F7] transition-colors">
              Modules
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
