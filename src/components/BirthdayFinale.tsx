import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Flame, Gift, Heart, RotateCcw, Sparkles } from 'lucide-react';

interface BirthdayFinaleProps {
  onWishBurst: () => void;
}

const TOTAL_CANDLES = 19;

type GiftStage = 'sealed' | 'prompt' | 'letter';

export function BirthdayFinale({ onWishBurst }: BirthdayFinaleProps) {
  const [litCandles, setLitCandles] = useState<boolean[]>(() => Array(TOTAL_CANDLES).fill(true));
  const [giftStage, setGiftStage] = useState<GiftStage>('sealed');
  const [teaseCount, setTeaseCount] = useState(0);

  const remainingLit = litCandles.filter(Boolean).length;
  const allBlownOut = remainingLit === 0;

  const blowSingleCandle = (idx: number) => {
    setLitCandles((prev) => {
      if (!prev[idx]) return prev;
      const next = [...prev];
      next[idx] = false;
      if (next.every((v) => !v)) {
        onWishBurst();
      }
      return next;
    });
  };

  const blowAll = () => {
    setLitCandles(Array(TOTAL_CANDLES).fill(false));
    onWishBurst();
  };

  const relightAll = () => {
    setLitCandles(Array(TOTAL_CANDLES).fill(true));
  };

  const openGiftLid = () => {
    setGiftStage('prompt');
    setTeaseCount(0);
    onWishBurst();
  };

  const revealLetter = () => {
    setGiftStage('letter');
    onWishBurst();
  };

  const resetGiftBox = () => {
    setGiftStage('sealed');
    setTeaseCount(0);
  };

  return (
    <section
      id="wish"
      className="relative overflow-hidden bg-gradient-to-b from-[#1a0b14] via-[#260e1d] to-[#12070d] py-24 text-[#fff1f5]"
    >
      {/* Glow behind cake */}
      <div
        aria-hidden="true"
        className="animate-glow-breath pointer-events-none absolute left-1/2 top-24 h-[360px] w-[460px] -translate-x-1/2 rounded-full bg-[#f43f7e]/18 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-6 lg:px-8">
        <div className="text-center">
          <p className="font-mono-tabular text-xs text-[#fde68a]">
            21 December 2026 · Turning 19
          </p>
          <h2
            dir="rtl"
            className="font-arabic mt-2 text-balance text-3xl font-extrabold text-white sm:text-4xl"
          >
            اتمني أمنية واطفي الـ 19 شمعة
          </h2>
          <p dir="rtl" className="font-arabic mx-auto mt-3 max-w-xl text-sm text-[#fda4af]/90 sm:text-base">
            دوسي على كل شمعة لوحدها أو اضغطي الزرار عشان تطفيهم كلهم مرة واحدة وتشوفي المفاجأة!
          </p>
        </div>

        {/* Interactive 19-Candle Birthday Cake */}
        <div className="mx-auto mt-12 flex max-w-2xl flex-col items-center">
          <div className="relative w-full rounded-3xl border border-white/10 bg-white/[0.03] px-5 pt-14 pb-10 sm:px-10">
            {/* Candles Row (19 interactive candles) */}
            <div className="mx-auto mb-[-6px] flex max-w-[440px] flex-wrap items-end justify-center gap-x-2.5 gap-y-5 px-2">
              {litCandles.map((isLit, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => blowSingleCandle(idx)}
                  aria-label={isLit ? `Blow out candle ${idx + 1}` : `Candle ${idx + 1} blown out`}
                  className="group relative flex flex-col items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[#fde68a]"
                >
                  {/* Flame or rising smoke */}
                  <div className="relative h-7 w-4">
                    {isLit ? (
                      <span
                        className="animate-flame absolute bottom-0 left-1/2 h-6 w-3.5 rounded-full bg-gradient-to-t from-[#f97316] via-[#fbbf24] to-[#fef9c3] shadow-[0_0_16px_rgba(251,191,36,0.9)]"
                        style={{ animationDelay: `${(idx * 0.08).toFixed(2)}s` }}
                      />
                    ) : (
                      <span className="animate-smoke absolute bottom-0 left-1/2 h-4 w-4 rounded-full bg-white/40 blur-[3px]" />
                    )}
                  </div>
                  {/* Wick */}
                  <span className="h-2 w-[2px] bg-[#2a101f]" />
                  {/* Wax stick */}
                  <span
                    className={`h-11 w-2.5 rounded-t-sm transition-transform duration-150 group-hover:scale-110 ${
                      idx % 3 === 0
                        ? 'bg-gradient-to-b from-[#fda4af] to-[#e11d64]'
                        : idx % 3 === 1
                          ? 'bg-gradient-to-b from-[#fff1f5] to-[#fbcfe8]'
                          : 'bg-gradient-to-b from-[#fde68a] to-[#f59e0b]'
                    }`}
                  />
                </button>
              ))}
            </div>

            {/* Layered Cake Illustration */}
            <div className="relative mx-auto flex max-w-[440px] flex-col items-center">
              {/* Top Tier */}
              <div className="relative z-10 h-14 w-[82%] overflow-hidden rounded-t-2xl bg-gradient-to-b from-[#fff1f5] via-[#fce7f3] to-[#f9a8d4] shadow-md">
                <div className="absolute inset-x-0 top-0 flex justify-around">
                  {Array.from({ length: 8 }).map((_, i) => (
                    <span
                      key={i}
                      className="h-6 w-8 rounded-b-full bg-white/85"
                    />
                  ))}
                </div>
                <p className="font-display italic absolute inset-x-0 bottom-1.5 text-center text-sm font-semibold text-[#9f1239]">
                  Youstina · 19
                </p>
              </div>
              {/* Bottom Tier */}
              <div className="relative h-20 w-[96%] overflow-hidden rounded-t-xl rounded-b-lg bg-gradient-to-b from-[#f43f7e] via-[#be123c] to-[#881337] shadow-xl">
                <div className="absolute inset-x-0 top-0 h-4 bg-[#fff1f5]/90" />
                <div className="absolute inset-x-4 top-8 flex justify-between">
                  {Array.from({ length: 9 }).map((_, i) => (
                    <span
                      key={i}
                      className="h-2.5 w-2.5 rounded-full bg-[#fde68a]/90 shadow-sm"
                    />
                  ))}
                </div>
                <p className="font-mono-tabular absolute inset-x-0 bottom-2 text-center text-xs text-[#ffe4ec]/90">
                  21 . 12 . 2007 — 21 . 12 . 2026
                </p>
              </div>
              {/* Cake Plate */}
              <div className="h-3.5 w-full rounded-full bg-gradient-to-r from-[#50253a] via-[#fda4af]/60 to-[#50253a] shadow-2xl" />
            </div>

            {/* Candle Actions */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              {!allBlownOut ? (
                <button
                  type="button"
                  onClick={blowAll}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#e11d64] to-[#f43f7e] px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[#e11d64]/30 transition-all hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
                >
                  <Flame className="h-4 w-4" />
                  <span className="font-arabic">اطفي الـ {remainingLit} شمعة كلهم</span>
                </button>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-wrap items-center justify-center gap-3"
                >
                  <p dir="rtl" className="font-arabic text-base font-bold text-[#fde68a]">
                    يا رب كل أمانيكي تتحقق السنة دي يا أحلى يوستينا!
                  </p>
                  <button
                    type="button"
                    onClick={relightAll}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-medium text-white hover:bg-white/[0.12] cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span className="font-arabic">ولّعي الشمع تاني</span>
                  </button>
                </motion.div>
              )}
            </div>
          </div>
        </div>

        {/* Interactive 3-Stage Animated Gift Box Reveal */}
        <div className="mx-auto mt-20 max-w-2xl">
          <div className="text-center">
            <p className="font-mono-tabular text-xs text-[#fda4af]/80">
              Special Surprise · Interactive Gift
            </p>
            <h3 dir="rtl" className="font-arabic mt-1.5 text-2xl font-extrabold text-white">
              {giftStage === 'sealed'
                ? 'في صندوق هدية مستنيكي..'
                : giftStage === 'prompt'
                  ? 'المفاجأة طلعت من الصندوق!'
                  : 'أغلى رسالة ليكي'}
            </h3>
          </div>

          <div className="relative mt-8 flex flex-col items-center">
            {/* Golden glow beneath the box */}
            <motion.div
              aria-hidden="true"
              animate={
                giftStage === 'sealed'
                  ? { scale: [1, 1.12, 1], opacity: [0.35, 0.55, 0.35] }
                  : { scale: 1.35, opacity: 0.72 }
              }
              transition={
                giftStage === 'sealed'
                  ? { repeat: Infinity, duration: 2.8, ease: 'easeInOut' }
                  : { duration: 0.5 }
              }
              className="pointer-events-none absolute top-10 h-44 w-64 rounded-full bg-gradient-to-t from-[#f43f7e]/45 via-[#fbbf24]/25 to-transparent blur-3xl"
            />

            <AnimatePresence mode="wait">
              {giftStage === 'sealed' && (
                <motion.button
                  key="gift-sealed"
                  type="button"
                  onClick={openGiftLid}
                  initial={{ opacity: 0, scale: 0.85, y: 18 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: -12 }}
                  whileHover={{
                    scale: 1.06,
                    rotate: [0, -3, 3, -2, 2, 0],
                    transition: { rotate: { duration: 0.55 }, scale: { duration: 0.2 } },
                  }}
                  whileTap={{ scale: 0.95 }}
                  aria-label="Open birthday gift box"
                  className="group relative flex flex-col items-center pt-10 pb-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#fde68a]"
                >
                  {/* Floating Bow + Lid */}
                  <motion.div
                    animate={{ y: [0, -4, 0] }}
                    transition={{ repeat: Infinity, duration: 2.4, ease: 'easeInOut' }}
                    className="relative z-20 flex flex-col items-center"
                  >
                    {/* Golden Ribbon Bow Loops */}
                    <div className="relative mb-[-6px] flex items-end justify-center gap-0.5">
                      <span className="h-9 w-12 -rotate-[22deg] rounded-full border-[5px] border-[#fde68a] bg-gradient-to-tr from-[#f59e0b]/40 to-[#fef08a]/60 shadow-lg" />
                      <span className="relative z-10 mb-1 h-5 w-5 rounded-full bg-gradient-to-br from-[#fef08a] to-[#d97706] shadow-md" />
                      <span className="h-9 w-12 rotate-[22deg] rounded-full border-[5px] border-[#fde68a] bg-gradient-to-tl from-[#f59e0b]/40 to-[#fef08a]/60 shadow-lg" />
                    </div>
                    {/* Box Lid */}
                    <div className="relative h-12 w-56 rounded-xl bg-gradient-to-b from-[#fb7185] via-[#e11d64] to-[#be123c] shadow-[0_10px_25px_rgba(0,0,0,0.45)] border border-white/20">
                      <span className="absolute inset-y-0 left-1/2 w-8 -translate-x-1/2 bg-gradient-to-r from-[#f59e0b] via-[#fef08a] to-[#f59e0b] shadow-sm" />
                      <span className="absolute inset-x-0 bottom-0 h-1.5 bg-black/15" />
                    </div>
                  </motion.div>

                  {/* Box Base */}
                  <div className="relative z-10 -mt-1 flex h-36 w-48 items-center justify-center overflow-hidden rounded-b-2xl bg-gradient-to-b from-[#be123c] via-[#9f1239] to-[#6d0d29] shadow-[0_24px_48px_rgba(0,0,0,0.55)] border-x border-b border-white/15">
                    {/* Vertical & horizontal satin gold ribbons */}
                    <span className="absolute inset-y-0 left-1/2 w-8 -translate-x-1/2 bg-gradient-to-r from-[#f59e0b] via-[#fde68a] to-[#f59e0b]" />
                    <span className="absolute inset-x-0 top-1/2 h-6 -translate-y-1/2 bg-gradient-to-b from-[#fde68a] via-[#fef08a] to-[#d97706] opacity-90" />
                    {/* Subtle center seal */}
                    <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-[#fff1f5] text-[#be123c] shadow-lg transition-transform duration-200 group-hover:scale-110">
                      <Gift className="h-6 w-6" />
                    </span>
                  </div>

                  {/* Interactive Tap Prompt */}
                  <motion.div
                    animate={{ y: [0, 4, 0] }}
                    transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
                    className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#fde68a]/40 bg-white/[0.08] px-5 py-2 text-sm font-semibold text-[#fef08a] backdrop-blur-sm transition-colors group-hover:bg-[#e11d64]/30 group-hover:text-white"
                  >
                    <Sparkles className="h-4 w-4" />
                    <span className="font-arabic">دوسي على الهدية عشان تفتحيها</span>
                  </motion.div>
                </motion.button>
              )}

              {giftStage === 'prompt' && (
                <motion.div
                  key="gift-prompt"
                  initial={{ opacity: 0, scale: 0.78, y: 36 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92, y: -14 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                  className="relative flex w-full max-w-lg flex-col items-center overflow-hidden rounded-3xl border border-[#fde68a]/40 bg-gradient-to-b from-[#3b1228] via-[#2b0f1f] to-[#1d0a15] px-6 py-10 text-center shadow-[0_28px_70px_rgba(225,29,100,0.35)] sm:px-10"
                >
                  {/* Popped Open Lid Floating Above */}
                  <motion.div
                    initial={{ y: 24, rotate: 0, opacity: 0 }}
                    animate={{ y: -6, rotate: -8, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 220, damping: 14 }}
                    className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#fbbf24] via-[#fde68a] to-[#f43f7e] text-[#3b0d21] shadow-xl shadow-[#f43f7e]/40"
                  >
                    <Heart className="h-8 w-8 fill-[#881337] text-[#881337]" />
                  </motion.div>

                  <p className="font-mono-tabular text-xs text-[#fde68a]">
                    Unlocked From Inside The Gift Box
                  </p>

                  <h4 dir="rtl" className="font-arabic mt-4 text-balance text-2xl font-extrabold text-white sm:text-3xl">
                    {teaseCount === 0
                      ? 'تحبي تعرفي الرسالة من بابا؟'
                      : teaseCount === 1
                        ? 'بلاش تتقلي.. تحبي تعرفي الرسالة من بابا؟'
                        : 'خلاص بقى دوسي وشوفي الكلام الحلو!'}
                  </h4>

                  <p dir="rtl" className="font-arabic mt-2 text-sm text-[#fda4af]/90">
                    في كلام متشال مخصوص عشانك جوه الهدية دي
                  </p>

                  <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={revealLetter}
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#e11d64] to-[#f43f7e] px-7 py-2.5 text-sm font-bold text-white shadow-lg shadow-[#e11d64]/40 cursor-pointer"
                    >
                      <Sparkles className="h-4 w-4 text-[#fde68a]" />
                      <span className="font-arabic">أيوه، افتحي الرسالة</span>
                    </motion.button>

                    <motion.button
                      type="button"
                      onClick={() => setTeaseCount((c) => Math.min(2, c + 1))}
                      animate={teaseCount > 0 ? { x: [0, -8, 8, -4, 4, 0] } : {}}
                      transition={{ duration: 0.35 }}
                      className="inline-flex min-h-[46px] items-center rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-xs font-medium text-[#fda4af] transition-colors hover:bg-white/[0.12] cursor-pointer"
                    >
                      <span className="font-arabic">استنى شوية</span>
                    </motion.button>
                  </div>
                </motion.div>
              )}

              {giftStage === 'letter' && (
                <motion.div
                  key="gift-letter"
                  initial={{ opacity: 0, y: 24, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 12, scale: 0.94 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="relative w-full origin-center rounded-3xl border border-[#f9a8d4]/45 bg-[#fff8fa] p-7 text-[#3b0d21] shadow-[0_28px_70px_rgba(225,29,100,0.28)] sm:p-10"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-mono-tabular text-xs text-[#9d4f69]">
                      To: Youstina · From: BABA (Tony) · 21/12/2026
                    </p>
                    <button
                      type="button"
                      onClick={resetGiftBox}
                      className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium text-[#9f1239] transition-colors hover:bg-[#fce7f3] cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span className="font-arabic">اقفلي الهدية</span>
                    </button>
                  </div>

                  <h3 dir="rtl" className="font-arabic mt-4 text-2xl font-extrabold text-[#881337]">
                    كل سنة وإنتي طيبة يا أحلى يوستينا في الدنيا
                  </h3>

                  <div dir="rtl" className="font-arabic mt-4 space-y-3 text-base leading-[2] text-[#4c142b]">
                    <p>
                      النهاردة كبرتي سنة وبقيتي 19 سنة.. ومش مصدق إن كل السنين الحلوة دي عدت وإحنا سوا! من أيام الرسمة الكيوت اللي على ورقة، وأيام ملف الوورد اللي مكتوب فيه &ldquo;Tony And Youstina Will Be Married After Six Years&rdquo;، لحد النهاردة وإنتي أشطر وأجمل أنيميتر في أولى جامعة.
                    </p>
                    <p>
                      عايزك دايمًا فاكرة إنك مميزة أوي، ضحكتك بتهون أي حاجة، ومجهودك وشغفك بالأنيميشن هيوصلك لأعلى مكان في الدنيا. أنا فخور بيكي أوي ومعاكي في كل خطوة.
                    </p>
                    <p className="font-bold text-[#be123c]">
                      Happy 19th Birthday يا موزتي.. بحبك أوي ودايمًا في ضهرك!
                    </p>
                  </div>

                  <p className="font-display italic mt-6 border-t border-[#f2d4df] pt-4 text-right text-lg text-[#9f1239]">
                    — Forever yours, Tony (BABA)
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
