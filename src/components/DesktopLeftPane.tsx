import React from 'react';
import { WEDDING_CONFIG } from '../data/weddingConfig';
import { LivingAtmosphereOverlay } from './LivingAtmosphereOverlay';
import { BatikKawungOverlay } from './OrnamentSVGs';

export const DesktopLeftPane: React.FC = () => {
  const { brideNick, groomNick, heroPhoto } = WEDDING_CONFIG.couple;
  const { displayDate, venueName } = WEDDING_CONFIG.event;

  return (
    <aside className="desk-cov overflow-hidden bg-[#1e0205] select-none">
      {/* Couple Portrait with Slow Cinema Ken Burns */}
      <img
        src={heroPhoto}
        alt={`${brideNick} & ${groomNick}`}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-center animate-ken-burns"
      />

      {/* Subtle Batik Kawung atmospheric overlay */}
      <BatikKawungOverlay opacity={0.05} />

      {/* Memonika Vertical Dark Cinema Gradient Overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(16, 2, 4, 0.25) 0%, rgba(18, 2, 4, 0.32) 52%, rgba(12, 1, 3, 0.9) 100%)',
        }}
      />

      {/* Living Golden Dust Motes floating over Portrait */}
      <LivingAtmosphereOverlay moteCount={14} className="absolute inset-0 pointer-events-none z-10" />

      {/* Double Antique-Gold Museum Inset Frame */}
      <div className="pointer-events-none absolute inset-4 border border-[#D7BB83]/35 rounded-sm z-10" />
      <div className="pointer-events-none absolute inset-6 border border-[#D7BB83]/18 rounded-sm z-10" />

      {/* Corner Diamond Accents */}
      <span className="pointer-events-none absolute top-3.5 left-3.5 h-2 w-2 rotate-45 bg-[#D7BB83]/80 z-10" />
      <span className="pointer-events-none absolute top-3.5 right-3.5 h-2 w-2 rotate-45 bg-[#D7BB83]/80 z-10" />
      <span className="pointer-events-none absolute bottom-3.5 left-3.5 h-2 w-2 rotate-45 bg-[#D7BB83]/80 z-10" />
      <span className="pointer-events-none absolute bottom-3.5 right-3.5 h-2 w-2 rotate-45 bg-[#D7BB83]/80 z-10" />

      {/* Centered Royal Film Poster Typography */}
      <div className="absolute inset-x-0 bottom-14 flex flex-col items-center justify-center px-8 text-center text-white z-20">
        <p className="font-pinyon text-4xl xl:text-5xl text-[#F7E7CE] drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
          The Wedding of
        </p>
        <h1 className="mt-1 font-display text-4xl xl:text-5xl font-semibold tracking-[0.2em] uppercase text-white drop-shadow-[0_4px_14px_rgba(0,0,0,0.85)]">
          {brideNick.toUpperCase()} &amp; {groomNick.toUpperCase()}
        </h1>
        <div className="mt-3 flex items-center gap-3">
          <span className="h-px w-10 bg-[#D7BB83]/70" />
          <p className="font-body text-base xl:text-lg tracking-wide text-[#F5E8D5] drop-shadow">
            {displayDate}
          </p>
          <span className="h-px w-10 bg-[#D7BB83]/70" />
        </div>
        <p className="mt-1.5 font-ui text-[10px] tracking-[0.25em] uppercase text-[#E0C387]/80">
          {venueName} · Yogyakarta
        </p>
      </div>
    </aside>
  );
};
