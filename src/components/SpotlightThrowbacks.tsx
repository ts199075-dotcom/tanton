import { motion } from 'framer-motion';
import { Expand } from 'lucide-react';
import { MEMORIES, MemoryItem } from '../data/memories';

interface SpotlightThrowbacksProps {
  onOpen: (item: MemoryItem) => void;
}

const FEATURED_IDS = [
  'animator-sketch',
  'programmer-struggle',
  'mحدش-يقولي-شده',
  'moza-cardigan',
];

export function SpotlightThrowbacks({ onOpen }: SpotlightThrowbacksProps) {
  const highlights = FEATURED_IDS.map((id) => MEMORIES.find((m) => m.id === id)).filter(
    (item): item is MemoryItem => Boolean(item)
  );

  return (
    <section
      id="throwbacks"
      className="relative overflow-hidden bg-gradient-to-b from-[#1e0c17] via-[#28101f] to-[#1a0b14] py-20 sm:py-24 text-[#fff1f5]"
    >
      {/* Ambient rose light accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-80px] top-1/3 h-[340px] w-[340px] rounded-full bg-[#e11d64]/15 blur-[110px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono-tabular text-xs text-[#fda4af]/85">
              Director&apos;s Cut · 4 Signature Frames
            </p>
            <h2
              dir="rtl"
              className="font-arabic mt-2 text-balance text-3xl font-extrabold text-white sm:text-4xl"
            >
              أشهر أربع لقطات في التاريخ
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#f9a8d4]/85" dir="rtl">
            من أول رسمة قلب على ورقة لحد ملف الوورد الأسطوري ولقطات الضحك والدلع.. دول اللي مينفعش يعدوا من غير سبوت لايت خاص!
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2">
          {highlights.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => onOpen(item)}
              initial={{ opacity: 0, y: 28, rotate: idx % 2 === 0 ? -1.2 : 1.2 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -6, scale: 1.015 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/12 bg-white/[0.04] text-left transition-colors hover:border-[#fb7185]/50 hover:bg-white/[0.07] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f43f7e]"
            >
              <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#140910]">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
                    item.objectPosition || 'object-center'
                  }`}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#190a13]/90 via-[#190a13]/20 to-transparent"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/45 text-white opacity-0 backdrop-blur-sm transition-all duration-200 group-hover:opacity-100"
                >
                  <Expand className="h-4 w-4" />
                </span>
                <p className="font-mono-tabular absolute bottom-3 left-4 text-xs text-[#fde68a]">
                  0{idx + 1} · {item.tag}
                </p>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 text-right" dir="rtl">
                <h3 className="font-arabic text-xl font-bold text-white transition-colors group-hover:text-[#fda4af] sm:text-2xl">
                  {item.captionAr}
                </h3>
                <p className="mt-2 text-sm text-[#f5d0dc]/80" dir="ltr">
                  {item.captionEn}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
