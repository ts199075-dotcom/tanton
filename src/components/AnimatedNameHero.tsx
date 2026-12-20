import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Music, Pause, Play, Sparkles, ArrowDown } from 'lucide-react';
import { HERO_FEATURE_IMAGE } from '../data/memories';

type MotionMode = 'glow' | 'bounce' | 'float' | 'strobe';

interface AnimatedNameHeroProps {
  onCelebrate: () => void;
  isPlayingMusic: boolean;
  onToggleMusic: () => void;
  sparkleCursor: boolean;
  onToggleSparkle: () => void;
}

const NAME_PART_1 = 'Animator'.split('');
const NAME_PART_2 = 'Youstina'.split('');

export function AnimatedNameHero({
  onCelebrate,
  isPlayingMusic,
  onToggleMusic,
  sparkleCursor,
  onToggleSparkle,
}: AnimatedNameHeroProps) {
  const [motionMode, setMotionMode] = useState<MotionMode>('glow');
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const handleCardMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 12, y: px * 12 });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  const renderAnimatedLetters = (letters: string[], isMain: boolean, startDelay: number) =>
    letters.map((char, i) => {
      const idx = startDelay + i;
      const modeClass =
        motionMode === 'glow'
          ? 'animate-neon-letter'
          : motionMode === 'strobe'
            ? 'animate-strobe-letter'
            : motionMode === 'float'
              ? 'animate-float-gentle'
              : '';

      return (
        <motion.span
          key={`${char}-${idx}`}
          initial={{ opacity: 0, y: 26, rotate: -6, scale: 0.85 }}
          animate={
            motionMode === 'bounce'
              ? {
                  opacity: 1,
                  y: [0, -14, 0],
                  scale: [1, 1.08, 1],
                  rotate: [0, i % 2 === 0 ? 4 : -4, 0],
                }
              : { opacity: 1, y: 0, rotate: 0, scale: 1 }
          }
          transition={
            motionMode === 'bounce'
              ? {
                  y: { repeat: Infinity, duration: 1.5, delay: i * 0.09, ease: 'easeInOut' },
                  scale: { repeat: Infinity, duration: 1.5, delay: i * 0.09, ease: 'easeInOut' },
                  rotate: { repeat: Infinity, duration: 1.5, delay: i * 0.09, ease: 'easeInOut' },
                  opacity: { duration: 0.45, delay: idx * 0.04 },
                }
              : { duration: 0.55, delay: idx * 0.045, type: 'spring', stiffness: 220, damping: 16 }
          }
          whileHover={{
            scale: 1.24,
            y: -10,
            rotate: i % 2 === 0 ? -8 : 8,
            color: '#fde68a',
            transition: { type: 'spring', stiffness: 420, damping: 14 },
          }}
          style={{ animationDelay: `${(idx * 0.17).toFixed(2)}s` }}
          className={`inline-block cursor-pointer select-none transition-colors ${modeClass} ${
            isMain
              ? 'shimmer-name font-display italic font-semibold'
              : 'text-[#FFD1E3] font-sans font-semibold tracking-wide'
          }`}
        >
          {char}
        </motion.span>
      );
    });

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-[#140910] via-[#220d1a] to-[#2b1020] pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      {/* Soft animated ambient spotlight orbs */}
      <div
        aria-hidden="true"
        className="animate-glow-breath pointer-events-none absolute -top-32 left-[8%] h-[420px] w-[420px] rounded-full bg-[#f43f7e]/20 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="animate-glow-breath pointer-events-none absolute top-24 right-[6%] h-[380px] w-[380px] rounded-full bg-[#fbbf24]/12 blur-[100px]"
        style={{ animationDelay: '2.5s' }}
      />

      {/* Subtle rotating geometric studio aperture ring */}
      <svg
        aria-hidden="true"
        viewBox="0 0 240 240"
        className="animate-orbit-slow pointer-events-none absolute -left-24 bottom-12 h-64 w-64 text-[#fda4af]/10 hidden lg:block"
      >
        <circle cx="120" cy="120" r="108" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="6 10" />
        <circle cx="120" cy="120" r="82" fill="none" stroke="currentColor" strokeWidth="0.75" />
      </svg>

      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
        {/* Hero Split */}
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Typographic & Kinetic Name Stage */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-5 flex flex-wrap items-center gap-2.5 text-sm text-[#fda4af]/90 font-mono-tabular"
            >
              <span>21 / 12 / 2007</span>
              <span aria-hidden="true" className="text-[#fb7185]/60">·</span>
              <span>Happy 19th Birthday</span>
              <span aria-hidden="true" className="text-[#fb7185]/60">·</span>
              <span className="font-arabic">أحلى عيد ميلاد</span>
            </motion.p>

            {/* The Big Light-Up Animated Title: Animator / Youstina */}
            <h1 className="text-balance text-[clamp(2.5rem,5.4vw,4.6rem)] leading-[1.08] tracking-tight">
              <span className="block mb-1 flex flex-wrap items-baseline gap-x-3">
                <span className="text-[0.58em] font-medium tracking-normal">
                  {renderAnimatedLetters(NAME_PART_1, false, 0)}
                </span>
                <motion.span
                  animate={{ opacity: [1, 0.25, 1], scale: [1, 1.15, 1] }}
                  transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
                  className="text-[0.6em] text-[#fbbf24] font-display italic select-none"
                  aria-hidden="true"
                >
                  /
                </motion.span>
              </span>
              <span className="block">
                {renderAnimatedLetters(NAME_PART_2, true, NAME_PART_1.length)}
              </span>
            </h1>

            {/* Egyptian Arabic + English Sweet Lead Copy */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.6 }}
              dir="rtl"
              className="font-arabic mt-6 max-w-xl text-base leading-[1.9] text-[#ffe4ec]/90 sm:text-lg"
            >
              كل سنة وإنتي أحلى وأشطر أنيميتر في الدنيا كلها! النهاردة مش أي يوم عادي.. ده يوم ما نورتي الكون يوم 21/12/2007. عملتلك هدية ليكي يا رب تعجبك!
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.6 }}
              className="mt-2 max-w-xl text-sm text-[#f9a8d4]/80"
            >
              Every frame of your life deserves applause, laughter, and a little bit of sparkle.
            </motion.p>

            {/* Kinetic Mode Switcher for Animator / Youstina Name */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.5 }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <span className="text-xs text-[#fda4af]/80 font-arabic whitespace-nowrap shrink-0">
                حركة الاسم:
              </span>
              <div
                role="tablist"
                aria-label="Name animation mode"
                className="inline-flex items-center gap-1 rounded-xl bg-white/[0.06] p-1 border border-white/10"
              >
                {(
                  [
                    { id: 'glow', label: 'Glow' },
                    { id: 'strobe', label: 'Blink' },
                    { id: 'bounce', label: 'Bounce' },
                    { id: 'float', label: 'Float' },
                  ] as const
                ).map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    role="tab"
                    aria-selected={motionMode === mode.id}
                    onClick={() => setMotionMode(mode.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      motionMode === mode.id
                        ? 'bg-[#f43f7e] text-white shadow-sm'
                        : 'text-[#ffe4ec]/75 hover:text-white hover:bg-white/[0.06]'
                    }`}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Primary & Secondary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.5 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <button
                type="button"
                onClick={onCelebrate}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#e11d64] to-[#f43f7e] px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[#e11d64]/30 transition-all duration-150 hover:scale-[1.03] hover:shadow-[#f43f7e]/50 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Sparkles className="h-4 w-4" />
                <span className="font-arabic">احتفل بيوستينا</span>
              </button>

              <button
                type="button"
                onClick={onToggleMusic}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-sm font-medium text-[#fff1f5] transition-colors hover:bg-white/[0.12] whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isPlayingMusic ? <Pause className="h-4 w-4 text-[#fda4af]" /> : <Play className="h-4 w-4 text-[#fda4af]" />}
                <span>{isPlayingMusic ? 'Pause Song' : 'Birthday Tune'}</span>
                <Music className="h-3.5 w-3.5 text-[#fbbf24]" />
              </button>

              <button
                type="button"
                onClick={onToggleSparkle}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-transparent px-3 py-2 text-xs font-medium text-[#fda4af]/85 transition-colors hover:text-white hover:bg-white/[0.05] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{sparkleCursor ? 'Sparkles On' : 'Sparkles Off'}</span>
              </button>
            </motion.div>

            <a
              href="#gallery"
              className="mt-7 inline-flex w-fit items-center gap-2 text-xs text-[#fda4af]/75 transition-colors hover:text-[#fff1f5]"
            >
              <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
              <span className="font-arabic">انزلي شوفي الـ 19 صورة والذكريات</span>
            </a>
          </div>

          {/* Right Split Visual Portrait Card with 3D Hover Tilt */}
          <div className="flex items-center justify-center lg:col-span-5">
            <motion.div
              ref={cardRef}
              onMouseMove={handleCardMove}
              onMouseLeave={resetTilt}
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              style={{
                transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                transition: tilt.x === 0 && tilt.y === 0 ? 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)' : 'transform 0.08s linear',
              }}
              className="group relative w-full max-w-[390px] lg:h-full lg:max-h-[540px]"
            >
              {/* Soft halo frame behind photo */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[28px] bg-gradient-to-tr from-[#f43f7e]/45 via-[#fb7185]/15 to-[#fbbf24]/35 opacity-75 blur-xl transition-opacity duration-300 group-hover:opacity-100"
              />

              {/* Photo container */}
              <div className="relative h-[430px] w-full overflow-hidden rounded-[22px] border border-white/15 bg-[#2a101f] shadow-2xl sm:h-[490px] lg:h-full">
                <img
                  src={HERO_FEATURE_IMAGE}
                  alt="Youstina smiling warmly in a bright red dress"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#140910]/90 via-[#140910]/45 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 text-right" dir="rtl">
                  <p className="font-arabic text-lg font-bold text-white">
                    الأحمر معمول عشانك إنتي وبس
                  </p>
                  <p className="mt-0.5 text-xs text-[#fde68a]" dir="ltr">
                    Born 21.12.2007 · Turning 19 & shining brighter every frame
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Full-Width Key Milestone Strip Below Split */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.6 }}
          className="mt-14 grid grid-cols-2 gap-6 border-t border-white/10 pt-7 sm:grid-cols-4"
        >
          {[
            { value: '21/12/2007', label: 'اليوم اللي الدنيا نورت فيه' },
            { value: '19', label: 'سنة من الضحك والجمال' },
            { value: '19 Frames', label: 'لقطات وذكريات متجمعة ليكي' },
            { value: '24 fps', label: 'أشطر أنيميتر في أولى جامعة' },
          ].map((stat) => (
            <div key={stat.value} className="group transition-transform duration-200 hover:-translate-y-0.5">
              <p className="font-mono-tabular text-xl font-semibold text-[#fff1f5] group-hover:text-[#fde68a] transition-colors sm:text-2xl">
                {stat.value}
              </p>
              <p dir="rtl" className="font-arabic mt-1 text-xs text-[#fda4af]/80 sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
