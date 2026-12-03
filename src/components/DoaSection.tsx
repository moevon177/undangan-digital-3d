import React from 'react';
import { WEDDING_CONFIG } from '../data/weddingConfig';
import { GoldDividerSVG } from './OrnamentSVGs';
import { Reveal3D } from './Reveal3D';

export const DoaSection: React.FC = () => {
  const { doaArabic, doaText, doaSource } = WEDDING_CONFIG.quotes;

  return (
    <section className="relative py-14 px-5 z-10">
      <Reveal3D variant="zoom-in">
        <div className="mx-auto max-w-[410px] rounded-[30px] border-2 border-[#D7BB83] bg-[#FFFAF5]/92 px-6 py-10 text-center shadow-[0_18px_42px_rgba(38,2,7,0.38)] backdrop-blur-sm">
          <p className="font-display text-xs font-semibold tracking-[0.22em] uppercase text-[#831919]">
            Doa Pengantin
          </p>
          <p
            className="mt-4 font-arabic text-2xl sm:text-[26px] leading-loose text-[#5A0000]"
            dir="rtl"
          >
            {doaArabic}
          </p>
          <GoldDividerSVG className="w-36 h-5 mx-auto my-3" />
          <p className="font-body text-xs sm:text-[13px] leading-relaxed text-[#5A0000]/90 italic">
            {doaText}
          </p>
          <p className="mt-3 font-display text-sm font-semibold tracking-wider text-[#831919]">
            — {doaSource} —
          </p>
        </div>
      </Reveal3D>
    </section>
  );
};
