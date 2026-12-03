import React from 'react';
import { Instagram } from 'lucide-react';
import { WEDDING_CONFIG } from '../data/weddingConfig';
import { BatikKawungOverlay, GoldDividerSVG, WeddingRingsSVG } from './OrnamentSVGs';
import { Reveal3D } from './Reveal3D';

export const CoupleSection: React.FC = () => {
  const {
    brideNick,
    brideFull,
    brideParents,
    brideInstagram,
    bridePhoto,
    groomNick,
    groomFull,
    groomParents,
    groomInstagram,
    groomPhoto,
  } = WEDDING_CONFIG.couple;

  return (
    <section id="mempelai" className="relative py-14 px-5 z-10">
      <Reveal3D variant="flip-up">
        <div className="arch-card relative mx-auto max-w-[420px] px-6 py-12 text-center overflow-hidden">
          <BatikKawungOverlay opacity={0.05} />

          <div className="relative z-10 flex flex-col items-center">
            <WeddingRingsSVG className="w-12 h-12 mb-2" />
            <p className="font-pinyon text-3xl sm:text-4xl text-[#831919]">
              We Are Getting Married!
            </p>
            <p className="mt-2 font-body text-xs sm:text-[13px] leading-relaxed text-[#5A0000]/85 max-w-[320px]">
              Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud menyelenggarakan akad dan
              resepsi pernikahan putra-putri kami:
            </p>

            <div className="my-5 w-full">
              <GoldDividerSVG className="w-40 h-5 mx-auto" />
            </div>

            {/* Bride Profile */}
            <Reveal3D variant="zoom-in" delayMs={100} className="flex flex-col items-center">
              <div className="p-1.5 rounded-full border-2 border-[#D7BB83] bg-gradient-to-b from-[#8A1B26] to-[#4C030A] shadow-lg">
                <div className="w-44 h-56 sm:w-48 sm:h-60 rounded-full overflow-hidden border-2 border-[#E0C387]">
                  <img
                    src={bridePhoto}
                    alt={brideFull}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </div>

              <h3 className="mt-5 font-script text-[48px] leading-none text-[#5A0000]">
                {brideNick}
              </h3>
              <p className="mt-1 font-display text-xl font-semibold text-[#5A0000]">
                {brideFull}
              </p>
              <p className="mt-1.5 font-body text-xs sm:text-[13px] text-[#5A0000]/85 max-w-[260px]">
                {brideParents}
              </p>
              <a
                href={`https://instagram.com/${brideInstagram.replace('@', '')}`}
                target="_blank"
                rel="noreferrer"
                className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-[#D7BB83] bg-white/80 px-3.5 py-1 text-[11px] font-ui text-[#5A0000] hover:bg-[#5A0000] hover:text-white transition"
              >
                <Instagram className="w-3.5 h-3.5" />
                <span>{brideInstagram}</span>
              </a>
            </Reveal3D>

            {/* Ampersand */}
            <div className="my-7 flex items-center justify-center gap-4 w-full">
              <span className="h-px w-16 bg-[#D7BB83]" />
              <span className="font-pinyon text-5xl text-[#5A0000]">&amp;</span>
              <span className="h-px w-16 bg-[#D7BB83]" />
            </div>

            {/* Groom Profile */}
            <Reveal3D variant="zoom-in" delayMs={150} className="flex flex-col items-center">
              <div className="p-1.5 rounded-full border-2 border-[#D7BB83] bg-gradient-to-b from-[#8A1B26] to-[#4C030A] shadow-lg">
                <div className="w-44 h-56 sm:w-48 sm:h-60 rounded-full overflow-hidden border-2 border-[#E0C387]">
                  <img
                    src={groomPhoto}
                    alt={groomFull}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </div>

              <h3 className="mt-5 font-script text-[48px] leading-none text-[#5A0000]">
                {groomNick}
              </h3>
              <p className="mt-1 font-display text-xl font-semibold text-[#5A0000]">
                {groomFull}
              </p>
              <p className="mt-1.5 font-body text-xs sm:text-[13px] text-[#5A0000]/85 max-w-[260px]">
                {groomParents}
              </p>
              <a
                href={`https://instagram.com/${groomInstagram.replace('@', '')}`}
                target="_blank"
                rel="noreferrer"
                className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-[#D7BB83] bg-white/80 px-3.5 py-1 text-[11px] font-ui text-[#5A0000] hover:bg-[#5A0000] hover:text-white transition"
              >
                <Instagram className="w-3.5 h-3.5" />
                <span>{groomInstagram}</span>
              </a>
            </Reveal3D>
          </div>

          {/* Subtle Corner Watercolor Floral Accents */}
          <img
            src={WEDDING_CONFIG.assets.flowerAccent}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="pointer-events-none absolute -left-8 -bottom-6 w-32 opacity-75"
          />
          <img
            src={WEDDING_CONFIG.assets.flowerAccent}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="pointer-events-none absolute -right-8 -bottom-6 w-32 opacity-75 scale-x-[-1]"
          />
        </div>
      </Reveal3D>
    </section>
  );
};
