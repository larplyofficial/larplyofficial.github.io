import { useRef, useState } from 'react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { AnimatedText } from './AnimatedText';
import { FadeIn } from './FadeIn';
import { Magnet } from './Magnet';

export function AboutSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !video.duration) return;
    setProgress((video.currentTime / video.duration) * 100);
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const video = videoRef.current;
    if (!video || !video.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    video.currentTime = ratio * video.duration;
    setProgress(ratio * 100);
  };

  return (
    <section
      id="about"
      className="relative min-h-screen bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-24 sm:py-32 flex flex-col items-center justify-center overflow-x-clip"
    >
      {/* 4 corner decorative artifacts inspired by the layout prompt & Larply video */}
      {/* Top-Left: Yellow Sticky Note */}
      <FadeIn
        delay={0.1}
        x={-80}
        y={0}
        duration={0.9}
        className="hidden lg:block absolute top-[7%] left-[3%] xl:left-[5%] z-0"
      >
        <Magnet padding={80} strength={4}>
          <div className="w-[185px] rotate-[-7deg] rounded-xl bg-[#F7E99E] p-5 text-[#18191D] shadow-2xl shadow-black/50">
            <p className="text-sm font-extrabold tracking-tight">Exam notes</p>
            <p className="text-xs font-medium text-black/70 mt-1">revise ch. 4 tonight</p>
          </div>
        </Magnet>
      </FadeIn>

      {/* Bottom-Left: Task Dial Pill */}
      <FadeIn
        delay={0.25}
        x={-80}
        y={0}
        duration={0.9}
        className="hidden lg:block absolute bottom-[12%] left-[4%] xl:left-[7%] z-0"
      >
        <Magnet padding={80} strength={4}>
          <div className="w-[205px] rotate-[5deg] rounded-2xl bg-[#16171E] border border-white/10 p-4 shadow-2xl shadow-black/50">
            <p className="text-[11px] uppercase tracking-wider text-[#FF6200] font-medium mb-2">
              Pinned Task
            </p>
            <div className="rounded-full bg-[#FF6200] px-4 py-2 text-xs font-semibold text-white">
              Revise Physics Ch. 4
            </div>
          </div>
        </Magnet>
      </FadeIn>

      {/* Top-Right: Pink Sticky Note */}
      <FadeIn
        delay={0.15}
        x={80}
        y={0}
        duration={0.9}
        className="hidden lg:block absolute top-[8%] right-[3%] xl:right-[5%] z-0"
      >
        <Magnet padding={80} strength={4}>
          <div className="w-[185px] rotate-[8deg] rounded-xl bg-[#F5C7CE] p-5 text-[#18191D] shadow-2xl shadow-black/50">
            <p className="text-sm font-extrabold tracking-tight">Formulas</p>
            <p className="text-xs font-medium text-black/70 mt-1 tabular-nums">
              F = ma · V = IR
            </p>
          </div>
        </Magnet>
      </FadeIn>

      {/* Bottom-Right: Study Timer Badge */}
      <FadeIn
        delay={0.3}
        x={80}
        y={0}
        duration={0.9}
        className="hidden lg:block absolute bottom-[10%] right-[4%] xl:right-[7%] z-0"
      >
        <Magnet padding={80} strength={4}>
          <div className="w-[148px] h-[148px] rounded-full bg-[#14151A] border border-white/10 flex flex-col items-center justify-center shadow-2xl shadow-black/50 relative">
            <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90 absolute inset-0">
              <circle
                cx="60"
                cy="60"
                r="52"
                stroke="rgba(215,226,234,0.1)"
                strokeWidth="7"
                fill="none"
              />
              <circle
                cx="60"
                cy="60"
                r="52"
                stroke="#FF6200"
                strokeWidth="7"
                fill="none"
                strokeDasharray="327"
                strokeDashoffset="52"
                strokeLinecap="round"
              />
            </svg>
            <span className="text-2xl font-bold text-white tabular-nums">25:00</span>
            <span className="text-[11px] text-[#D7E2EA]/60 uppercase tracking-wider">Lock in</span>
          </div>
        </Magnet>
      </FadeIn>

      {/* Center Content */}
      <div className="relative z-10 w-full max-w-5xl flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
        <FadeIn delay={0} y={40}>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight text-center select-none"
            style={{ fontSize: 'clamp(3rem, 11vw, 150px)' }}
          >
            Why larply
          </h2>
        </FadeIn>

        <AnimatedText
          text="Still juggling five apps just to study? Larply replaces unsorted notes, timetable screenshots, overdue tasks, scattered calendar alerts, and forgotten exam reminders with one calm, offline-first study workspace."
          className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[620px] text-[clamp(1.05rem,2vw,1.45rem)]"
        />

        {/* Embedded Larply 30s Launch Film */}
        <FadeIn delay={0.2} y={30} className="w-full max-w-4xl" as="div">
          <div id="film" className="scroll-mt-24">
            <div className="flex items-center justify-between mb-3 px-1">
              <span className="text-xs sm:text-sm uppercase tracking-widest text-[#D7E2EA]/70 font-medium">
                Product Film · 0:30
              </span>
              <span className="text-xs text-[#D7E2EA]/50">
                Radial Dial, Notes, Exams &amp; Timer
              </span>
            </div>

            <div className="relative rounded-[28px] sm:rounded-[36px] overflow-hidden border border-[#D7E2EA]/20 bg-[#121318] shadow-2xl shadow-black/60 group">
              <video
                ref={videoRef}
                src={`${import.meta.env.BASE_URL}assets/aistudio/larply_ad_30s_no_voiceover_e43cd384.mp4`}
                className="w-full aspect-video object-cover block cursor-pointer"
                playsInline
                loop
                muted={isMuted}
                onClick={togglePlay}
                onTimeUpdate={handleTimeUpdate}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
              />

              {/* Center Play Affordance when paused */}
              {!isPlaying && (
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label="Play Larply 30-second product film"
                  className="absolute inset-0 flex items-center justify-center bg-black/25 transition-colors hover:bg-black/15 cursor-pointer"
                >
                  <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#FF6200] text-white flex items-center justify-center shadow-2xl shadow-orange-600/40 transition-transform duration-200 hover:scale-105">
                    <Play className="w-7 h-7 sm:w-8 sm:h-8 ml-1 fill-white" />
                  </span>
                </button>
              )}

              {/* Bottom slim custom controls bar */}
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent px-4 sm:px-6 pb-4 pt-10 flex items-center gap-4">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Pause video' : 'Play video'}
                  className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-sm text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4" />
                  ) : (
                    <Play className="w-4 h-4 ml-0.5 fill-white" />
                  )}
                </button>

                <div
                  role="progressbar"
                  aria-valuenow={Math.round(progress)}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  onClick={handleSeek}
                  className="flex-1 h-1.5 rounded-full bg-white/20 cursor-pointer overflow-hidden"
                >
                  <div
                    className="h-full bg-[#FF6200] transition-all duration-100"
                    style={{ width: `${progress}%` }}
                  />
                </div>

                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                  className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-sm text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                >
                  {isMuted ? (
                    <VolumeX className="w-4 h-4" />
                  ) : (
                    <Volume2 className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </FadeIn>

      </div>
    </section>
  );
}
