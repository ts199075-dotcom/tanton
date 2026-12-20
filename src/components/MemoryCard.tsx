import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Maximize2 } from 'lucide-react';
import { MemoryItem } from '../data/memories';

interface MemoryCardProps {
  item: MemoryItem;
  index: number;
  isLiked: boolean;
  onToggleLike: (id: string) => void;
  onOpen: (item: MemoryItem) => void;
}

export function MemoryCard({ item, index, isLiked, onToggleLike, onOpen }: MemoryCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [imgFailed, setImgFailed] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 8, y: px * 8 });
  };

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 26, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: Math.min(index % 4, 3) * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className="group relative"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: tilt.x === 0 && tilt.y === 0 ? 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)' : 'transform 0.08s linear',
        }}
        className="overflow-hidden rounded-2xl bg-white border border-[#f2d4df] shadow-[0_8px_28px_-14px_rgba(159,18,57,0.18)] transition-shadow duration-200 hover:shadow-[0_18px_42px_-16px_rgba(225,29,100,0.32)]"
      >
        {/* Image Wrapper */}
        <button
          type="button"
          onClick={() => onOpen(item)}
          className={`relative block w-full overflow-hidden bg-[#f9e6ed] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e11d64] ${
            item.aspectClass || 'aspect-[3/4]'
          }`}
          aria-label={`Open photo: ${item.title}`}
        >
          {!imgFailed ? (
            <img
              src={item.image}
              alt={item.title}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 ${
                item.objectPosition || 'object-top'
              }`}
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#fce7f3] to-[#ffe4e6] p-6 text-center text-[#881337]">
              <Heart className="mb-2 h-8 w-8 opacity-40" />
              <p className="font-arabic text-sm font-semibold">{item.title}</p>
            </div>
          )}

          {/* Subtle dark scrim appearing smoothly on hover */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#2a0a18]/80 via-[#2a0a18]/15 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
          />

          {/* Expand affordance on hover */}
          <span
            aria-hidden="true"
            className="absolute top-3 left-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#881337] opacity-0 backdrop-blur-sm transition-all duration-200 group-hover:opacity-100 group-hover:scale-105"
          >
            <Maximize2 className="h-4 w-4" />
          </span>

          {/* Bottom floating hover cue */}
          <span
            dir="rtl"
            className="font-arabic absolute inset-x-4 bottom-3 translate-y-2 text-xs font-medium text-[#fff1f5] opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100"
          >
            دوسي عشان تشوفي الصورة كاملة
          </span>
        </button>

        {/* Card Caption Area */}
        <div className="p-4">
          <div className="flex items-center justify-between gap-2 text-xs text-[#9d4f69]">
            <span className="font-mono-tabular">
              {item.frameNumber} / 19
              <span aria-hidden="true" className="mx-1.5 text-[#dba8b9]">·</span>
              {item.tag}
            </span>

            <button
              type="button"
              onClick={() => onToggleLike(item.id)}
              aria-label={isLiked ? 'Unlike memory' : 'Like memory'}
              aria-pressed={isLiked}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#b45377] transition-all duration-150 hover:bg-[#fce7f3] hover:scale-110 active:scale-95 cursor-pointer"
            >
              <Heart
                className={`h-4 w-4 transition-colors ${
                  isLiked ? 'fill-[#e11d64] text-[#e11d64]' : 'text-[#b45377]'
                }`}
              />
            </button>
          </div>

          <h3 dir="rtl" className="font-arabic mt-1.5 text-base font-bold text-[#3b0d21]">
            {item.title}
          </h3>
          <p
            dir="rtl"
            className={`font-arabic mt-1 text-sm leading-relaxed ${
              item.exactUserCaption ? 'font-semibold text-[#be123c]' : 'text-[#6e334a]'
            }`}
          >
            {item.captionAr}
          </p>
          <p className="mt-1.5 text-xs text-[#9d5a73]">
            {item.captionEn}
          </p>
        </div>
      </div>
    </motion.article>
  );
}
