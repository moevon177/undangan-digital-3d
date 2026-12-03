import React from 'react';
import { WEDDING_CONFIG } from '../data/weddingConfig';
import { BatikKawungOverlay, GoldDividerSVG } from './OrnamentSVGs';
import { Reveal3D } from './Reveal3D';

export const QuoteSection: React.FC = () => {
  const { quotePhoto, brideNick, groomNick } = WEDDING_CONFIG.couple;
  const { quranArabic, quranText, quranSource } = WEDDING_CONFIG.quotes;

  return (
    <section
      id="ayat-suci"
      className="relative py-14 px-5 overflow-hidden"
      style={{
        background: 'radial-gradient(circle at top center, #8A1B26 0%, #4C030A 72%)',
      }}
    >
      <BatikKawungOverlay opacity={0.07} />

      {/* Subtle Hanging Gold Leaf Garland Accents */}
      <img
        src={WEDDING_CONFIG.assets.goldLeaves}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute left-0 top-6 w-14 opacity-45"
      />
      <img
        src={WEDDING_CONFIG.assets.goldLeaves}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute right-0 top-6 w-14 opacity-45 scale-x-[-1]"
      />

      <div className="relative z-10 flex flex-col items-center">
        {/* Top-Arched Couple Portrait */}
        <Reveal3D variant="zoom-in" className="w-full max-w-[340px]">
          <div className="overflow-hidden rounded-t-[260px] rounded-b-[24px] border-2 border-[#D7BB83] shadow-[0_20px_45px_rgba(0,0,0,0.45)] bg-[#2c0206]">
            <img
              src={quotePhoto}
              alt={`${brideNick} & ${groomNick} di Pendopo`}
              loading="lazy"
              decoding="async"
              className="w-full aspect-[3/4] object-cover object-center transition-transform duration-700 hover:scale-105"
            />
          </div>
        </Reveal3D>

        {/* Cream & Gold Bordered Quran Verse Card */}
        <Reveal3D variant="fade-up" delayMs={150} className="w-full max-w-[420px] -mt-8 relative z-20">
          <div className="rounded-[26px] border-2 border-[#D7BB83] bg-[#FFFAF5]/95 px-6 py-8 text-center shadow-[0_16px_38px_rgba(0,0,0,0.4)]">
            <p className="font-arabic text-2xl sm:text-[26px] leading-loose text-[#5A0000]" dir="rtl">
              بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
            </p>
            <GoldDividerSVG className="w-36 h-5 mx-auto my-2" />
            <p
              className="font-arabic text-lg sm:text-xl leading-loose text-[#831919] mt-2"
              dir="rtl"
            >
              {quranArabic}
            </p>
            <p className="mt-4 font-body text-[13px] sm:text-sm leading-relaxed text-[#5A0000]/90 italic">
              {quranText}
            </p>
            <p className="mt-3 font-display text-sm font-semibold tracking-[0.14em] uppercase text-[#831919]">
              — {quranSource} —
            </p>
          </div>
        </Reveal3D>
      </div>
    </section>
  );
};
