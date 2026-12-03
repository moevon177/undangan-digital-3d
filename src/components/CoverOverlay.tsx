import React, { useEffect, useState } from 'react';
import { MailOpen } from 'lucide-react';
import { WEDDING_CONFIG } from '../data/weddingConfig';
import { BatikKawungOverlay, GoldDividerSVG } from './OrnamentSVGs';

interface CoverOverlayProps {
  guestName: string;
  isOpened: boolean;
  onOpen: () => void;
}

export const CoverOverlay: React.FC<CoverOverlayProps> = ({
  guestName,
  isOpened,
  onOpen,
}) => {
  const { brideNick, groomNick } = WEDDING_CONFIG.couple;
  const { assets } = WEDDING_CONFIG;
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  useEffect(() => {
    const preloadUrls = [
      assets.mistyTrees,
      assets.bridgePond,
      assets.wayangKulit,
      assets.bananaPalm,
      assets.butterflyPink,
    ];
    for (const url of preloadUrls) {
      const img = new Image();
      img.src = url;
    }
  }, [assets]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-ny * 5.5).toFixed(2)),
      ry: Number((nx * 5.5).toFixed(2)),
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <section
      id="eltemplate-cover"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`fixed-column-cover flex items-center justify-center px-5 py-8 overflow-hidden transition-all duration-[950ms] ease-out ${
        isOpened
          ? 'opacity-0 scale-[1.06] pointer-events-none'
          : 'opacity-100 scale-100'
      }`}
      style={{ perspective: '1200px' }}
    >
      {/* Composed from Separated Modular Assets */}
      <img
        src={assets.skyBatik}
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-top animate-ken-burns"
      />
      <img
        src={assets.canopyBurgundy}
        alt=""
        className="pointer-events-none absolute -left-12 -top-10 w-52 h-auto opacity-95 -rotate-12"
      />
      <img
        src={assets.canopyBurgundy}
        alt=""
        className="pointer-events-none absolute -right-12 -top-10 w-52 h-auto opacity-95 scale-x-[-1] -rotate-12"
      />
      <img
        src={assets.goldLeaves}
        alt=""
        className="pointer-events-none absolute left-0 top-20 w-16 h-auto opacity-85"
      />
      <img
        src={assets.goldLeaves}
        alt=""
        className="pointer-events-none absolute right-0 top-20 w-16 h-auto opacity-85 scale-x-[-1]"
      />

      {/* Center Arch Frame with Interactive 3D Tilt */}
      <div
        className="relative z-10 w-full max-w-[390px] arch-card px-6 py-[clamp(1.5rem,4.5vh,3rem)] text-center overflow-hidden transition-transform duration-300 ease-out"
        style={{
          transformStyle: 'preserve-3d',
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        }}
      >
        {/* Faint Batik & Standalone Joglo Watermark inside Arch */}
        <BatikKawungOverlay opacity={0.07} />
        <img
          src={assets.jogloPavilion}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 bottom-2 w-[90%] mx-auto h-auto opacity-[0.14]"
        />

        <div className="relative z-10 flex flex-col items-center">
          <p className="font-display text-xs sm:text-sm font-semibold tracking-[0.26em] text-[#5A0000] uppercase">
            THE WEDDING OF
          </p>

          <div className="mt-3 space-y-0.5">
            <h2 className="font-script text-[clamp(42px,6.8vh,62px)] leading-[1.05] text-[#5A0000]">
              {brideNick}
            </h2>
            <p className="font-pinyon text-[clamp(24px,4vh,36px)] text-[#831919] leading-none">&amp;</p>
            <h2 className="font-script text-[clamp(42px,6.8vh,62px)] leading-[1.05] text-[#5A0000]">
              {groomNick}
            </h2>
          </div>

          <div className="my-[clamp(0.6rem,1.8vh,1rem)] w-full">
            <GoldDividerSVG className="w-40 h-5 mx-auto" />
          </div>

          <div className="mt-1 space-y-1">
            <p className="font-body text-xs text-[#5A0000]/85">Kepada Yth.</p>
            <p className="font-body text-xs text-[#5A0000]/85">Bapak/Ibu/Saudara/i</p>
            <p className="pt-1 font-body text-lg sm:text-xl font-semibold text-[#5A0000] tracking-wide">
              {guestName}
            </p>
          </div>

          <button
            type="button"
            onClick={onOpen}
            className="mt-[clamp(0.9rem,2.8vh,1.75rem)] inline-flex items-center gap-2.5 rounded-full px-7 py-3 btn-maroon-gold font-body text-xs font-medium tracking-[0.12em] uppercase cursor-pointer animate-pulse-ring"
          >
            <MailOpen className="w-4 h-4 text-[#FFE8B6]" />
            <span>BUKA UNDANGAN</span>
          </button>
        </div>
      </div>

      {/* Foreground Cover Bottom Floral Bouquet */}
      <img
        src={assets.flowerAccent}
        alt=""
        className="pointer-events-none absolute -left-8 bottom-6 w-36 h-auto z-20"
      />
      <img
        src={assets.flowerAccent}
        alt=""
        className="pointer-events-none absolute -right-8 bottom-6 w-36 h-auto z-20 scale-x-[-1]"
      />
      <img
        src={assets.floralBouquet}
        alt=""
        className="pointer-events-none absolute inset-x-[-6%] -bottom-5 w-[112%] max-w-none h-auto z-20"
      />
    </section>
  );
};
