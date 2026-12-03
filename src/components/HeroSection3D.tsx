import React, { useState } from 'react';
import { ChevronDown, RotateCcw } from 'lucide-react';
import { WEDDING_CONFIG } from '../data/weddingConfig';
import { JogloLivingStage } from './JogloLivingStage';

interface HeroSection3DProps {
  isOpened: boolean;
  replayToken: number;
  onReplay3D: () => void;
}

export const HeroSection3D: React.FC<HeroSection3DProps> = ({
  isOpened,
  replayToken,
  onReplay3D,
}) => {
  const [heroTextVisible, setHeroTextVisible] = useState(false);
  const { brideNick, groomNick } = WEDDING_CONFIG.couple;
  const { displayDate, venueName } = WEDDING_CONFIG.event;

  const handleOpeningComplete = () => {
    setHeroTextVisible(true);
  };

  const handleReplay = () => {
    setHeroTextVisible(false);
    onReplay3D();
  };

  const showText = isOpened && heroTextVisible;

  return (
    <section
      id="open"
      className="relative w-full overflow-hidden bg-[#f5ede0] flex flex-col justify-between"
      style={{ height: 'var(--app-h, 100dvh)', minHeight: '540px' }}
    >
      {/* 4-Shot Cinema Camera Rig & 12-Asset Living Stage */}
      <JogloLivingStage
        isOpened={isOpened}
        replayToken={replayToken}
        onOpeningComplete={handleOpeningComplete}
      />

      {/* Seamless Feathered Bottom Gradient Bridge into Quote Section */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#4C030A] via-[#4C030A]/45 to-transparent z-20" />

      {/* Theatrical Royal Title Card inside Open Upper Batik Kawung Sky */}
      <div className="relative z-20 mt-[clamp(1.25rem,5.5vh,4rem)] mb-auto flex flex-col items-center text-center px-6 pointer-events-none">
        {/* Animated Gold Filigree Crest Hairline */}
        <div
          className={`flex items-center justify-center gap-2.5 mb-1.5 transition-all duration-1000 ${
            showText ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
          }`}
        >
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#A78D59]" />
          <span className="h-1.5 w-1.5 rotate-45 bg-[#A78D59]" />
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#A78D59]" />
        </div>

        <div
          className={`transition-all duration-1000 ease-out ${
            showText ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <p
            className="font-pinyon text-[clamp(24px,3.8vh,34px)] leading-none text-[#3B0E11]"
            style={{
              textShadow: '0 2px 18px rgba(255,250,242,0.96), 0 0 8px rgba(255,250,242,0.85)',
            }}
          >
            The Wedding Of
          </p>
        </div>

        <div
          className={`mt-1.5 transition-all duration-[1150ms] delay-200 ease-out ${
            showText ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-6 scale-95'
          }`}
        >
          <h2
            className={`font-display text-[clamp(28px,4.6vh,42px)] font-medium leading-[1.04] uppercase text-[#5A0000] transition-[letter-spacing] duration-[1200ms] ${
              showText ? 'tracking-[0.18em]' : 'tracking-[0.34em]'
            }`}
            style={{
              textShadow: '0 3px 20px rgba(255,250,242,0.98), 0 0 10px rgba(255,250,242,0.9)',
            }}
          >
            {brideNick}
          </h2>
          <p
            className="font-pinyon text-[clamp(22px,3.4vh,32px)] text-[#3B0E11] leading-none my-0.5"
            style={{
              textShadow: '0 2px 16px rgba(255,250,242,0.96)',
            }}
          >
            &amp;
          </p>
          <h2
            className={`font-display text-[clamp(28px,4.6vh,42px)] font-medium leading-[1.04] uppercase text-[#5A0000] transition-[letter-spacing] duration-[1200ms] ${
              showText ? 'tracking-[0.18em]' : 'tracking-[0.34em]'
            }`}
            style={{
              textShadow: '0 3px 20px rgba(255,250,242,0.98), 0 0 10px rgba(255,250,242,0.9)',
            }}
          >
            {groomNick}
          </h2>
        </div>

        <div
          className={`mt-[clamp(0.4rem,1.4vh,0.85rem)] space-y-0.5 transition-all duration-1000 delay-500 ease-out ${
            showText ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <p
            className="font-body text-xs sm:text-[13px] tracking-[0.08em] text-[#4C1618]"
            style={{
              textShadow: '0 2px 14px rgba(255,250,242,0.96)',
            }}
          >
            {displayDate}
          </p>
          <p
            className="font-ui text-[9px] sm:text-[10px] tracking-[0.22em] uppercase text-[#7A3528]"
            style={{
              textShadow: '0 2px 12px rgba(255,250,242,0.95)',
            }}
          >
            {venueName} · Yogyakarta
          </p>
        </div>
      </div>

      {/* Whisper-Delicate Hairline Scroll Cue */}
      <div className="relative z-30 pb-5 flex flex-col items-center">
        <a
          href="#ayat-suci"
          aria-label="Gulir ke bawah"
          className="inline-flex flex-col items-center gap-1 text-[#FFF5E4]/80 hover:text-white transition"
        >
          <span className="h-5 w-px bg-gradient-to-b from-transparent to-[#E0C387]" />
          <ChevronDown className="w-4 h-4 text-[#E0C387] animate-bounce" />
        </a>
      </div>

      {/* Discreet Bottom-Left Circular Replay Movie Button */}
      {isOpened && (
        <button
          type="button"
          onClick={handleReplay}
          aria-label="Putar ulang film pembuka 3D"
          title="Putar ulang film pembuka 3D"
          className="absolute bottom-6 left-4 z-30 flex h-9 w-9 items-center justify-center rounded-full border border-[#D7BB83]/65 bg-[#131313]/55 text-[#F7E5C8] opacity-65 hover:opacity-100 hover:bg-[#4C030A]/90 backdrop-blur-sm transition cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      )}
    </section>
  );
};
