import React from 'react';
import { CalendarPlus } from 'lucide-react';
import { buildGoogleCalendarUrl, WEDDING_CONFIG } from '../data/weddingConfig';
import { Reveal3D } from './Reveal3D';

export const GununganSection: React.FC = () => {
  return (
    <section className="relative py-14 px-6 bg-[#4C030A] text-center text-white z-10 overflow-hidden">
      <Reveal3D variant="zoom-in" className="flex flex-col items-center">
        <div className="animate-gentle-float w-48 sm:w-56 mx-auto">
          <img
            src={WEDDING_CONFIG.assets.gununganWayang}
            alt="Gunungan Wayang Jawa"
            loading="lazy"
            decoding="async"
            className="w-full h-auto object-contain drop-shadow-[0_14px_30px_rgba(0,0,0,0.65)]"
          />
        </div>

        <p className="mt-4 font-arabic text-2xl text-[#FFF3DD]" dir="rtl">
          بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
        </p>

        <p className="mt-4 font-body text-xs sm:text-[13px] leading-relaxed text-[#F7E9D7]/90 max-w-[340px]">
          Dengan memohon rahmat dan ridho Allah SWT, kami mengundang Bapak/Ibu/Saudara/i untuk
          menghadiri acara pernikahan kami:
        </p>

        <a
          href={buildGoogleCalendarUrl()}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-md border-2 border-[#D7BB83] bg-white px-5 py-2.5 font-body text-xs font-semibold text-[#5A0000] hover:bg-[#D7BB83] hover:text-[#3b0207] transition shadow-md"
        >
          <CalendarPlus className="w-4 h-4" />
          <span>Save to Calendar</span>
        </a>
      </Reveal3D>
    </section>
  );
};
