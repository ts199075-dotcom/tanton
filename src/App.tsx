import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { Heart, Play, Sparkles } from 'lucide-react';
import { AmbientCanvas } from './components/AmbientCanvas';
import { AnimatedNameHero } from './components/AnimatedNameHero';
import { BirthdayFinale } from './components/BirthdayFinale';
import { LightboxModal } from './components/LightboxModal';
import { MemoryCard } from './components/MemoryCard';
import { SpotlightThrowbacks } from './components/SpotlightThrowbacks';
import { MEMORIES, MemoryCategory, MemoryItem, STORY_CARDS } from './data/memories';
import { playBirthdayMelody, stopBirthdayMelody } from './utils/musicBox';

const STORAGE_LIKES_KEY = 'youstina_birthday_likes_v1';

const FILTER_TABS: Array<{ id: MemoryCategory; label: string }> = [
  { id: 'all', label: 'الكل (19)' },
  { id: 'glam', label: 'أحلى إطلالات' },
  { id: 'funny', label: 'ضحك ودلع' },
  { id: 'throwbacks', label: 'ذكريات وهدايا' },
];

const MARQUEE_PHRASES = [
  'Animator / Youstina',
  'Happy 19th Birthday',
  '21 · 12 · 2007',
  'أشطر أنيميتر في الدنيا',
  '24 fps of Pure Magic',
  'الموزه بتاعتنا',
];

export default function App() {
  const [filter, setFilter] = useState<MemoryCategory>('all');
  const [likedIds, setLikedIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_LIKES_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [activePhotoId, setActivePhotoId] = useState<string | null>(null);
  const [isSlideshowActive, setIsSlideshowActive] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const [sparkleCursor, setSparkleCursor] = useState(true);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);

  const triggerBurst = () => setBurstKey((k) => k + 1);

  const toggleLike = (id: string) => {
    setLikedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        window.localStorage.setItem(STORAGE_LIKES_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors in restricted iframes
      }
      return next;
    });
  };

  const toggleMusic = () => {
    if (isPlayingMusic) {
      stopBirthdayMelody();
      setIsPlayingMusic(false);
    } else {
      setIsPlayingMusic(true);
      playBirthdayMelody(() => setIsPlayingMusic(false));
    }
  };

  const filteredMemories = useMemo(
    () => (filter === 'all' ? MEMORIES : MEMORIES.filter((m) => m.category === filter)),
    [filter]
  );

  const activeIndex = useMemo(
    () => (activePhotoId ? filteredMemories.findIndex((m) => m.id === activePhotoId) : -1),
    [activePhotoId, filteredMemories]
  );

  const activeItem: MemoryItem | null = activeIndex >= 0 ? filteredMemories[activeIndex] : null;

  const openPhoto = (item: MemoryItem) => {
    if (filter !== 'all' && item.category !== filter) {
      setFilter('all');
    }
    setActivePhotoId(item.id);
  };

  const showNext = () => {
    if (!filteredMemories.length) return;
    const nextIdx = (activeIndex + 1) % filteredMemories.length;
    setActivePhotoId(filteredMemories[nextIdx].id);
  };

  const showPrev = () => {
    if (!filteredMemories.length) return;
    const prevIdx = (activeIndex - 1 + filteredMemories.length) % filteredMemories.length;
    setActivePhotoId(filteredMemories[prevIdx].id);
  };

  const startReel = () => {
    if (!filteredMemories.length) return;
    setActivePhotoId(filteredMemories[0].id);
    setIsSlideshowActive(true);
  };

  // Auto-advance slideshow reel when enabled
  useEffect(() => {
    if (!isSlideshowActive || !activeItem) return;
    const timer = window.setInterval(() => {
      setActivePhotoId((currId) => {
        const idx = filteredMemories.findIndex((m) => m.id === currId);
        if (idx === -1) return filteredMemories[0]?.id ?? null;
        return filteredMemories[(idx + 1) % filteredMemories.length].id;
      });
    }, 3200);
    return () => window.clearInterval(timer);
  }, [isSlideshowActive, activeItem, filteredMemories]);

  // Clean up audio on unmount
  useEffect(() => () => stopBirthdayMelody(), []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#140910] text-[#fff1f5]">
        <AmbientCanvas burstKey={burstKey} sparkleCursor={sparkleCursor} />

        {/* Clean 3-Zone Top Bar Contract */}
        <header className="fixed inset-x-0 top-0 z-30 border-b border-white/10 bg-[#140910]/80 backdrop-blur-md">
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
            {/* Zone 1: Single text wordmark */}
            <a
              href="#top"
              className="font-display italic text-xl font-semibold tracking-tight text-white whitespace-nowrap shrink-0"
            >
              Youstina
            </a>

            {/* Zone 2: Clean single-line nav links */}
            <nav className="hidden items-center gap-7 text-sm font-medium text-[#fda4af]/85 md:flex">
              <a href="#throwbacks" className="transition-colors hover:text-white whitespace-nowrap shrink-0">
                Throwbacks
              </a>
              <a href="#gallery" className="transition-colors hover:text-white whitespace-nowrap shrink-0">
                Memories
              </a>
              <a href="#story" className="transition-colors hover:text-white whitespace-nowrap shrink-0">
                Story
              </a>
              <a href="#wish" className="transition-colors hover:text-white whitespace-nowrap shrink-0">
                Birthday Wish
              </a>
            </nav>

            {/* Zone 3: 1 primary action */}
            <button
              type="button"
              onClick={triggerBurst}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#e11d64] px-4 py-2 text-xs font-semibold text-white transition-all hover:bg-[#f43f7e] active:scale-95 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Celebrate</span>
            </button>
          </div>
        </header>

        <main>
          {/* 1. Kinetic Light-Up Hero Stage */}
          <AnimatedNameHero
            onCelebrate={triggerBurst}
            isPlayingMusic={isPlayingMusic}
            onToggleMusic={toggleMusic}
            sparkleCursor={sparkleCursor}
            onToggleSparkle={() => setSparkleCursor((v) => !v)}
          />

          {/* Animated Marquee Ribbon Divider */}
          <div
            aria-hidden="true"
            className="overflow-hidden border-y border-white/10 bg-[#321226] py-3 text-sm text-[#fde68a]"
          >
            <div className="animate-marquee-track">
              {[...MARQUEE_PHRASES, ...MARQUEE_PHRASES, ...MARQUEE_PHRASES].map((phrase, i) => (
                <span key={`${phrase}-${i}`} className="mx-6 inline-flex items-center gap-6 whitespace-nowrap font-arabic font-medium">
                  <span>{phrase}</span>
                  <span className="text-[#fb7185]">·</span>
                </span>
              ))}
            </div>
          </div>

          {/* 2. Director's Cut: 4 Signature Exact-Caption Highlights */}
          <SpotlightThrowbacks onOpen={openPhoto} />

          {/* 3. Blush Pearl Scrapbook Gallery (All 19 Photos) */}
          <section id="gallery" className="relative bg-[#fff6f9] py-20 text-[#3b0d21] sm:py-24">
            <div className="mx-auto max-w-6xl px-6 lg:px-8">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <p className="font-mono-tabular text-xs text-[#9d4f69]">
                    Curated Archive · {filteredMemories.length} of {MEMORIES.length} Frames
                    {likedIds.length > 0 && (
                      <>
                        <span aria-hidden="true" className="mx-2 text-[#dba8b9]">·</span>
                        <span className="inline-flex items-center gap-1 text-[#e11d64]">
                          <Heart className="h-3 w-3 fill-[#e11d64]" />
                          {likedIds.length} liked
                        </span>
                      </>
                    )}
                  </p>
                  <h2
                    dir="rtl"
                    className="font-arabic mt-2 text-balance text-3xl font-extrabold text-[#4a0e27] sm:text-4xl"
                  >
                    ألبوم ذكرياتك كلها في مكان واحد
                  </h2>
                </div>

                {/* Working Filter Tabs + Slideshow Reel Control */}
                <div className="flex flex-wrap items-center gap-3">
                  <div
                    role="tablist"
                    aria-label="Filter photos"
                    className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-[#f7e1ea] p-1"
                  >
                    {FILTER_TABS.map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={filter === tab.id}
                        onClick={() => setFilter(tab.id)}
                        className={`font-arabic rounded-lg px-3 py-1.5 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                          filter === tab.id
                            ? 'bg-white text-[#9f1239] shadow-sm'
                            : 'text-[#7c3752] hover:text-[#4a0e27]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={startReel}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-[#881337] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#be123c] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Play className="h-3.5 w-3.5 fill-white" />
                    <span className="font-arabic">شغلي العرض</span>
                  </button>
                </div>
              </div>

              {/* Animated Photo Grid */}
              <motion.div
                layout
                className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
              >
                <AnimatePresence mode="popLayout">
                  {filteredMemories.map((item, idx) => (
                    <MemoryCard
                      key={item.id}
                      item={item}
                      index={idx}
                      isLiked={likedIds.includes(item.id)}
                      onToggleLike={toggleLike}
                      onOpen={openPhoto}
                    />
                  ))}
                </AnimatePresence>
              </motion.div>
            </div>
          </section>

          {/* 4. Storyboard Chapters Section */}
          <section id="story" className="bg-[#fbeaf1] py-20 text-[#3b0d21] sm:py-24">
            <div className="mx-auto max-w-6xl px-6 lg:px-8">
              <div className="max-w-2xl">
                <p className="font-mono-tabular text-xs text-[#9d4f69]">
                  Storyboard · 04 Scenes
                </p>
                <h2
                  dir="rtl"
                  className="font-arabic mt-2 text-balance text-3xl font-extrabold text-[#4a0e27] sm:text-4xl"
                >
                  حكايتنا كأنها فيلم أنيميشن
                </h2>
              </div>

              <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                {STORY_CARDS.map((card, i) => (
                  <motion.div
                    key={card.id}
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    whileHover={{ y: -6 }}
                    transition={{ duration: 0.45, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col justify-between rounded-2xl border border-[#edc9d8] bg-white/90 p-6 shadow-sm transition-shadow hover:shadow-md"
                  >
                    <div>
                      <p className="font-mono-tabular text-xs text-[#be123c]">
                        {card.chapter} · {card.titleEn}
                      </p>
                      <h3 dir="rtl" className="font-arabic mt-3 text-lg font-bold text-[#3b0d21]">
                        {card.titleAr}
                      </h3>
                      <p dir="rtl" className="font-arabic mt-2 text-sm leading-relaxed text-[#6b2f47]">
                        {card.bodyAr}
                      </p>
                    </div>
                    <p className="mt-5 border-t border-[#f3d9e4] pt-3 text-xs italic text-[#9d4f69] font-display">
                      {card.noteEn}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* 5. Interactive Birthday Cake & Unfolding Letter Finale */}
          <BirthdayFinale onWishBurst={triggerBurst} />
        </main>

        {/* Quiet Clean Footer */}
        <footer className="border-t border-white/10 bg-[#12070d] py-8 text-center text-xs text-[#fda4af]/70">
          <p className="font-arabic">
            اتعمل مخصوص لعيد ميلاد أشطر أنيميتر · Youstina · 21/12/2007
          </p>
        </footer>

        {/* Fullscreen Lightbox Viewer */}
        <LightboxModal
          item={activeItem}
          totalCount={filteredMemories.length}
          currentIndex={Math.max(0, activeIndex)}
          isLiked={activeItem ? likedIds.includes(activeItem.id) : false}
          isSlideshowActive={isSlideshowActive}
          onClose={() => {
            setIsSlideshowActive(false);
            setActivePhotoId(null);
          }}
          onPrev={showPrev}
          onNext={showNext}
          onToggleLike={toggleLike}
          onToggleSlideshow={() => setIsSlideshowActive((v) => !v)}
        />
      </div>
    </MotionConfig>
  );
}
