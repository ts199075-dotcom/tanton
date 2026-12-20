import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Heart, Pause, Play, X } from 'lucide-react';
import { MemoryItem } from '../data/memories';

interface LightboxModalProps {
  item: MemoryItem | null;
  totalCount: number;
  currentIndex: number;
  isLiked: boolean;
  isSlideshowActive: boolean;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onToggleLike: (id: string) => void;
  onToggleSlideshow: () => void;
}

export function LightboxModal({
  item,
  totalCount,
  currentIndex,
  isLiked,
  isSlideshowActive,
  onClose,
  onPrev,
  onNext,
  onToggleLike,
  onToggleSlideshow,
}: LightboxModalProps) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft') onPrev();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [item, onClose, onNext, onPrev]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0f050b]/92 p-4 backdrop-blur-md sm:p-8"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid w-full max-w-5xl grid-cols-1 overflow-hidden rounded-2xl border border-white/15 bg-[#1c0c16] shadow-2xl lg:grid-cols-12"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-[#e11d64] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Media Panel */}
            <div className="relative flex max-h-[60vh] items-center justify-center bg-[#0d0409] lg:col-span-7 lg:max-h-[82vh]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={item.id}
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.26 }}
                  className="max-h-[60vh] w-full object-contain lg:max-h-[82vh]"
                />
              </AnimatePresence>

              {/* Prev / Next floating arrows */}
              <button
                type="button"
                onClick={onPrev}
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-transform hover:scale-105 hover:bg-[#e11d64] cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={onNext}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-transform hover:scale-105 hover:bg-[#e11d64] cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Caption & Controls Panel */}
            <div className="flex flex-col justify-between p-6 text-[#fff1f5] sm:p-8 lg:col-span-5">
              <div>
                <p className="font-mono-tabular text-xs text-[#fda4af]/85">
                  {String(currentIndex + 1).padStart(2, '0')} / {String(totalCount).padStart(2, '0')}
                  <span aria-hidden="true" className="mx-2 text-[#fb7185]/40">·</span>
                  {item.tag}
                </p>

                <h3 dir="rtl" className="font-arabic mt-4 text-2xl font-extrabold text-white">
                  {item.title}
                </h3>

                <p dir="rtl" className="font-arabic mt-4 text-base leading-[1.9] text-[#ffe4ec]/95">
                  {item.captionAr}
                </p>

                <p className="mt-4 border-t border-white/10 pt-4 text-sm italic text-[#f9a8d4]/85 font-display">
                  &ldquo;{item.captionEn}&rdquo;
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={() => onToggleLike(item.id)}
                  className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-colors cursor-pointer ${
                    isLiked
                      ? 'bg-[#e11d64] text-white'
                      : 'border border-white/15 bg-white/[0.06] text-white hover:bg-white/[0.12]'
                  }`}
                >
                  <Heart className={`h-4 w-4 ${isLiked ? 'fill-white' : ''}`} />
                  <span className="font-arabic">{isLiked ? 'حبيتها أوي' : 'عجبتني'}</span>
                </button>

                <button
                  type="button"
                  onClick={onToggleSlideshow}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2 text-sm font-medium text-[#fde68a] transition-colors hover:bg-white/[0.12] cursor-pointer"
                >
                  {isSlideshowActive ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  <span>{isSlideshowActive ? 'Pause Reel' : 'Auto Play'}</span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
