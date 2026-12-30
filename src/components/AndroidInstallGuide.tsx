import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  Check,
  Globe,
  Pause,
  Play,
  RotateCw,
  Settings,
  Star,
} from 'lucide-react';
import { LarplyMascot } from './LarplyBrand';

const STEP_DURATIONS = [1700, 1800, 1700, 1500, 1900, 2400];

const STEP_META = [
  { id: 0, short: 'Open', caption: 'Tap your browser on Android to start.' },
  { id: 1, short: 'Download', caption: 'Tap Download Larply on this page.' },
  { id: 2, short: 'Confirm', caption: 'Confirm downloading Larply.apk.' },
  { id: 3, short: 'Open APK', caption: 'Tap Open File once the download finishes.' },
  { id: 4, short: 'Allow', caption: 'Turn on Allow from this source.' },
  { id: 5, short: 'Done', caption: 'Larply is installed and ready to study.' },
];

function TapRipple({
  className = '',
  delay = 0.45,
}: {
  className?: string;
  delay?: number;
}) {
  return (
    <motion.span
      aria-hidden="true"
      initial={{ scale: 0.4, opacity: 0 }}
      animate={{ scale: [0.4, 1.15, 1.55], opacity: [0, 0.9, 0] }}
      transition={{ duration: 0.85, delay, ease: 'easeOut' }}
      className={`pointer-events-none absolute w-12 h-12 rounded-full border-2 border-[#FF6200] bg-[#FF6200]/25 ${className}`}
    />
  );
}

function LarplyAppTile({ size = 'sm' }: { size?: 'sm' | 'lg' }) {
  const dim = size === 'lg' ? 'w-12 h-12 rounded-[14px]' : 'w-11 h-11 rounded-[12px]';
  return (
    <div
      className={`${dim} bg-[#181920] border border-[#FF6200]/50 flex items-center justify-center shadow-lg shadow-orange-600/25`}
    >
      <svg viewBox="0 0 64 64" fill="none" className="w-7 h-7" aria-hidden="true">
        <path
          d="M52 10C38 14 26 26 19 42L12 52L27 48C39 42 48 28 52 10Z"
          fill="#FF6200"
        />
        <path d="M18 46L34 26C38 21 43 17 48 14L27 48H18Z" fill="#FF8C3B" opacity="0.6" />
        <path d="M14 54H54L49 46H22L14 54Z" fill="#FF6200" />
      </svg>
    </div>
  );
}

export function AndroidInstallGuide() {
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [allowOn, setAllowOn] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      setIsPlaying(false);
    }
  }, []);

  useEffect(() => {
    if (step === 4) {
      setAllowOn(false);
      const t = window.setTimeout(() => setAllowOn(true), 650);
      return () => window.clearTimeout(t);
    }
    setAllowOn(step > 4);
  }, [step]);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setTimeout(() => {
      setStep((prev) => (prev + 1) % STEP_DURATIONS.length);
    }, STEP_DURATIONS[step]);
    return () => window.clearTimeout(timer);
  }, [step, isPlaying]);

  return (
    <div className="flex flex-col items-center gap-5 w-full max-w-[340px]">
      {/* Phone Bezel Frame */}
      <div className="relative w-[290px] sm:w-[310px] aspect-[9/18.2] rounded-[42px] bg-[#09090B] border-[7px] border-[#262830] shadow-[0_30px_80px_rgba(0,0,0,0.75)] overflow-hidden flex flex-col">
        {/* Top subtle notch / speaker bar */}
        <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-16 h-1.5 rounded-full bg-white/10 z-30 pointer-events-none" />

        {/* Screen Area */}
        <div className="relative flex-1 w-full h-full overflow-hidden">
          <AnimatePresence mode="wait">
            {/* Step 0 & Step 5: Home Screen */}
            {(step === 0 || step === 5) && (
              <motion.div
                key={step === 0 ? 'home-start' : 'home-installed'}
                initial={{ opacity: 0.7 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.28 }}
                className="relative w-full h-full flex flex-col justify-between p-5 pt-14 pb-6 overflow-hidden"
                style={{
                  background:
                    step === 5
                      ? 'linear-gradient(180deg, #0D1F19 0%, #0E2B22 52%, #0C1A15 100%)'
                      : 'linear-gradient(180deg, #101116 0%, #1C130F 55%, #2B170B 100%)',
                }}
              >
                {/* Warm organic waves matching the reference video style in Larply colors */}
                <svg
                  viewBox="0 0 320 220"
                  fill="none"
                  className="pointer-events-none absolute bottom-0 inset-x-0 w-full"
                  aria-hidden="true"
                >
                  <path
                    d="M0 78C78 52 142 118 228 84C272 67 298 72 320 82V220H0V78Z"
                    fill={step === 5 ? '#10B981' : '#FF6200'}
                    fillOpacity={step === 5 ? '0.24' : '0.28'}
                  />
                  <path
                    d="M0 128C88 104 168 164 252 126C282 113 304 116 320 124V220H0V128Z"
                    fill={step === 5 ? '#059669' : '#FF8533'}
                    fillOpacity={step === 5 ? '0.28' : '0.32'}
                  />
                  <path
                    d="M0 166C92 148 188 188 320 154V220H0V166Z"
                    fill={step === 5 ? '#047857' : '#C83E00'}
                    fillOpacity="0.45"
                  />
                </svg>

                {/* Center Brand / Checkmark */}
                <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center pb-12">
                  {step === 0 ? (
                    <>
                      <LarplyMascot
                        className="w-24 h-21 mb-3 drop-shadow-xl"
                        waving={false}
                        trackCursor={false}
                      />
                      <h3 className="text-[22px] font-black leading-[1.1] tracking-tight text-white">
                        Direct Download
                        <br />
                        <span className="text-[#FF8533]">for Android</span>
                      </h3>
                    </>
                  ) : (
                    <motion.div
                      initial={{ scale: 0.75, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="flex flex-col items-center"
                    >
                      <div className="w-16 h-16 rounded-full bg-[#10B981] text-white flex items-center justify-center mb-4 shadow-xl shadow-emerald-600/35">
                        <Check className="w-9 h-9 stroke-[3]" />
                      </div>
                      <h3 className="text-[28px] font-black tracking-tight text-white">
                        Installed!
                      </h3>
                      <p className="text-xs text-emerald-200/80 mt-1">
                        Open Larply to start studying
                      </p>
                    </motion.div>
                  )}
                </div>

                {/* Home Dock Icons */}
                <div className="relative z-10 flex items-center justify-end gap-4 px-2">
                  {step === 5 && (
                    <motion.div
                      initial={{ scale: 0, opacity: 0, y: 12 }}
                      animate={{ scale: 1, opacity: 1, y: 0 }}
                      transition={{ delay: 0.25, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="flex flex-col items-center gap-1 mr-auto"
                    >
                      <LarplyAppTile size="sm" />
                      <span className="text-[10px] font-medium text-white">Larply</span>
                    </motion.div>
                  )}

                  <div className="relative flex flex-col items-center gap-1">
                    {step === 0 && (
                      <TapRipple className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-2/3" delay={0.65} />
                    )}
                    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#6366F1] to-[#4338CA] flex items-center justify-center text-white shadow-lg">
                      <Globe className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-medium text-white/90">Internet</span>
                  </div>

                  <div className="flex flex-col items-center gap-1">
                    <div className="w-11 h-11 rounded-[12px] bg-[#2D313B] border border-white/10 flex items-center justify-center text-white shadow-lg">
                      <Settings className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-medium text-white/90">Settings</span>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Steps 1, 2, 3: Mini Mobile Browser Showing Larply Download Page */}
            {(step === 1 || step === 2 || step === 3) && (
              <motion.div
                key="browser-flow"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="relative w-full h-full bg-[#111217] flex flex-col text-white pt-6"
              >
                {/* Browser address bar */}
                <div className="px-3.5 py-2.5 flex items-center justify-between border-b border-white/[0.08] bg-[#16171F]">
                  <Star className="w-3.5 h-3.5 text-[#D7E2EA]/40" />
                  <span className="text-[11px] font-medium text-[#D7E2EA]/85 tracking-wide">
                    larply.app/android
                  </span>
                  <RotateCw className="w-3.5 h-3.5 text-[#D7E2EA]/40" />
                </div>

                {/* Mini website nav */}
                <div className="px-4 py-2 flex items-center gap-3 text-[9px] uppercase tracking-wider text-[#D7E2EA]/50 border-b border-white/[0.06]">
                  <span className="text-[#FF6200] font-semibold">Larply</span>
                  <span>Features</span>
                  <span>Modules</span>
                  <span>Android</span>
                </div>

                {/* Mini preview showcase */}
                <div className="flex-1 flex flex-col items-center justify-center px-4 text-center pb-6">
                  <div className="relative flex items-center justify-center mb-5 h-36 w-full">
                    {/* Left mini screen: Sticky Notes */}
                    <div className="w-[82px] h-[118px] -rotate-6 -mr-4 rounded-xl bg-[#1C1E26] border border-white/10 p-2 shadow-xl flex flex-col gap-1.5">
                      <div className="h-2 w-8 rounded bg-[#FF6200]/70" />
                      <div className="grid grid-cols-2 gap-1 flex-1">
                        <div className="rounded bg-[#F7E99E]" />
                        <div className="rounded bg-[#C6DCF5]" />
                        <div className="rounded bg-[#C9ECC9]" />
                        <div className="rounded bg-[#F5C7CE]" />
                      </div>
                    </div>
                    {/* Right mini screen: Task Dial */}
                    <div className="w-[92px] h-[134px] rotate-2 rounded-xl bg-[#F5F2EC] border border-white/20 p-2.5 shadow-2xl flex flex-col justify-between text-[#111216] z-10">
                      <div className="flex items-center justify-between">
                        <span className="text-[7px] font-bold uppercase tracking-wider opacity-60">
                          Dial
                        </span>
                        <span className="w-2.5 h-2.5 rounded-full bg-[#FF6200]" />
                      </div>
                      <div className="space-y-1">
                        <div className="h-2.5 rounded-full bg-black/10" />
                        <div className="h-5 rounded-full bg-[#FF6200] flex items-center px-1.5">
                          <span className="h-1.5 w-10 rounded bg-white/90" />
                        </div>
                        <div className="h-2.5 rounded-full bg-black/10 w-3/4" />
                      </div>
                      <div className="h-6 rounded-lg bg-white border border-black/5 flex items-center justify-center">
                        <span className="text-[9px] font-black tabular-nums">25:00</span>
                      </div>
                    </div>
                  </div>

                  <h4 className="text-base font-black tracking-tight text-white">
                    Larply for Android
                  </h4>
                  <p className="text-[10px] leading-relaxed text-[#D7E2EA]/65 mt-1.5 max-w-[205px]">
                    Direct offline-first install with Task Dial, sticky notes, exams, and focus timer.
                  </p>

                  <div className="relative mt-5 w-full">
                    {step === 1 && (
                      <TapRipple
                        className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
                        delay={0.65}
                      />
                    )}
                    <div className="w-full py-2.5 rounded-xl bg-[#FF6200] text-white text-xs font-bold tracking-wide shadow-lg shadow-orange-600/30">
                      Download Larply
                    </div>
                  </div>
                </div>

                {/* Scrim & Bottom Sheet for Steps 2 & 3 */}
                <AnimatePresence>
                  {(step === 2 || step === 3) && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-black/55 z-20 flex flex-col justify-end p-3"
                    >
                      <motion.div
                        initial={{ y: 40, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 30, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="rounded-2xl bg-[#1A1C24] border border-white/15 p-4 shadow-2xl"
                      >
                        {step === 2 ? (
                          <>
                            <h5 className="text-sm font-bold text-white">Download file?</h5>
                            <p className="text-xs font-semibold text-[#FF8533] mt-1">
                              Larply.apk
                            </p>
                            <p className="text-[10px] leading-snug text-[#D7E2EA]/65 mt-2">
                              Only download this file if you trust its source.
                            </p>
                            <div className="flex items-center justify-between gap-2 mt-4 pt-2 border-t border-white/10">
                              <span className="flex-1 text-center text-xs font-medium text-[#D7E2EA]/75 py-1.5">
                                Cancel
                              </span>
                              <span className="w-px h-4 bg-white/10" />
                              <div className="relative flex-1 text-center">
                                <TapRipple
                                  className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                                  delay={0.55}
                                />
                                <span className="block text-xs font-bold text-[#FF6200] py-1.5">
                                  Download
                                </span>
                              </div>
                            </div>
                          </>
                        ) : (
                          <div className="flex flex-col items-center text-center py-1">
                            <p className="text-xs text-[#D7E2EA]/75">1 file downloaded.</p>
                            <div className="relative mt-3 w-full">
                              <TapRipple
                                className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                                delay={0.45}
                              />
                              <span className="block w-full py-2 rounded-xl bg-[#FF6200]/15 border border-[#FF6200]/50 text-xs font-bold text-[#FF8533]">
                                Open File
                              </span>
                            </div>
                          </div>
                        )}
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}

            {/* Step 4: Android Settings — Install unknown apps */}
            {step === 4 && (
              <motion.div
                key="settings-unknown"
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="w-full h-full bg-[#111217] text-white pt-9 px-4 flex flex-col"
              >
                <div className="flex items-center gap-3 pb-5 border-b border-white/[0.08]">
                  <ArrowLeft className="w-4 h-4 text-[#D7E2EA]" />
                  <h4 className="text-sm font-semibold tracking-tight">
                    Install unknown apps
                  </h4>
                </div>

                <div className="flex items-center gap-3 py-5 border-b border-white/[0.08]">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#6366F1] to-[#4338CA] flex items-center justify-center text-white shrink-0">
                    <Globe className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Internet</p>
                    <p className="text-[11px] text-[#D7E2EA]/50">Browser</p>
                  </div>
                </div>

                <div className="relative flex items-center justify-between py-5">
                  <span className="text-xs font-medium text-[#F2F4F7]">
                    Allow from this source
                  </span>

                  <div className="relative">
                    <TapRipple
                      className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                      delay={0.45}
                    />
                    <div
                      className={`w-11 h-6 rounded-full p-0.5 transition-colors duration-200 flex items-center ${
                        allowOn ? 'bg-[#FF6200] justify-end' : 'bg-white/20 justify-start'
                      }`}
                    >
                      <motion.span
                        layout
                        transition={{ type: 'spring', stiffness: 520, damping: 32 }}
                        className="w-5 h-5 rounded-full bg-white shadow"
                      />
                    </div>
                  </div>
                </div>

                <p className="text-[11px] leading-relaxed text-[#D7E2EA]/55 mt-1">
                  Allows installing Larply directly from your browser. You can turn this back off
                  right after setup.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Android bottom nav bar indicators */}
        <div className="h-6 bg-black/90 flex items-center justify-center gap-8 shrink-0">
          <span className="w-2.5 h-2.5 border border-white/25 rounded-[2px]" />
          <span className="w-2.5 h-2.5 border border-white/25 rounded-full" />
          <span className="w-0 h-0 border-y-[4px] border-y-transparent border-r-[6px] border-r-white/25" />
        </div>
      </div>

      {/* Step caption + interactive step switcher */}
      <div className="w-full text-center space-y-3">
        <p className="text-xs sm:text-sm text-[#D7E2EA]/80 min-h-[20px]">
          <span className="text-[#FF8533] font-semibold tabular-nums mr-1.5">
            {step + 1}/6
          </span>
          {STEP_META[step].caption}
        </p>

        <div className="flex items-center justify-center gap-1.5">
          {STEP_META.map((item) => {
            const active = item.id === step;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setStep(item.id);
                  setIsPlaying(false);
                }}
                aria-label={`Show step ${item.id + 1}: ${item.short}`}
                className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                  active ? 'w-7 bg-[#FF6200]' : 'w-2 bg-white/20 hover:bg-white/40'
                }`}
              />
            );
          })}

          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            aria-label={isPlaying ? 'Pause install walkthrough' : 'Play install walkthrough'}
            className="ml-2 w-7 h-7 rounded-full bg-white/[0.08] hover:bg-white/[0.16] text-[#D7E2EA] flex items-center justify-center transition-colors cursor-pointer"
          >
            {isPlaying ? (
              <Pause className="w-3 h-3" />
            ) : (
              <Play className="w-3 h-3 ml-0.5 fill-current" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
