import React, { useEffect, useState } from 'react';
import { CalendarPlus } from 'lucide-react';
import { buildGoogleCalendarUrl, WEDDING_CONFIG } from '../data/weddingConfig';
import { Reveal3D } from './Reveal3D';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateTimeLeft(targetIso: string): TimeLeft {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export const CountdownSection: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    calculateTimeLeft(WEDDING_CONFIG.event.dateISO)
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft(WEDDING_CONFIG.event.dateISO));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const tiles = [
    { label: 'Hari', value: timeLeft.days },
    { label: 'Jam', value: timeLeft.hours },
    { label: 'Menit', value: timeLeft.minutes },
    { label: 'Detik', value: timeLeft.seconds },
  ];

  return (
    <section
      id="save-the-date"
      className="relative py-14 px-5 z-10 bg-gradient-to-b from-[#4C030A]/92 via-[#5A0000]/88 to-[#4C030A]/92 overflow-hidden"
    >
      <img
        src={WEDDING_CONFIG.assets.goldLeaves}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-6 w-14 opacity-45"
      />
      <img
        src={WEDDING_CONFIG.assets.goldLeaves}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-6 w-14 opacity-45 scale-x-[-1]"
      />
      <Reveal3D variant="zoom-in">
        <div className="mx-auto max-w-[410px] rounded-t-[260px] rounded-b-[28px] border-2 border-[#D7BB83] bg-[#FFFAF5]/90 px-6 py-12 text-center shadow-[0_18px_45px_rgba(0,0,0,0.45)] backdrop-blur-sm">
          <h3 className="font-pinyon text-[46px] leading-none text-[#5A0000]">Save The Date</h3>
          <p className="mt-2 font-body text-xs text-[#831919] tracking-wide">
            {WEDDING_CONFIG.event.displayDate}
          </p>

          <div className="mt-7 grid grid-cols-2 gap-3.5 max-w-[290px] mx-auto">
            {tiles.map((tile) => (
              <div
                key={tile.label}
                className="rounded-xl bg-gradient-to-b from-[#7B131D] to-[#4C030A] border border-[#D7BB83]/70 py-3.5 px-2 text-white shadow-md"
              >
                <div className="font-serif-num text-4xl font-semibold leading-none tracking-tight text-[#FFF6E5]">
                  {String(tile.value).padStart(2, '0')}
                </div>
                <div className="mt-1.5 font-body text-[11px] tracking-widest uppercase text-[#E0C387]">
                  {tile.label}
                </div>
              </div>
            ))}
          </div>

          <a
            href={buildGoogleCalendarUrl()}
            target="_blank"
            rel="noreferrer"
            className="mt-7 inline-flex items-center gap-2 rounded-lg border-2 border-[#831919] bg-white px-5 py-2.5 font-body text-xs font-semibold text-[#5A0000] hover:bg-[#5A0000] hover:text-white transition shadow-sm"
          >
            <CalendarPlus className="w-4 h-4" />
            <span>Save to Calendar</span>
          </a>
        </div>
      </Reveal3D>
    </section>
  );
};
