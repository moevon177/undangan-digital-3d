import React from 'react';
import { Heart } from 'lucide-react';
import { WEDDING_CONFIG } from '../data/weddingConfig';
import { GoldDividerSVG } from './OrnamentSVGs';
import { Reveal3D } from './Reveal3D';

export const LoveStorySection: React.FC = () => {
  const { loveStoryPhoto, brideNick, groomNick } = WEDDING_CONFIG.couple;

  return (
    <section id="love-story" className="relative py-14 px-5 z-10">
      <Reveal3D variant="fade-up">
        <div className="arch-card mx-auto max-w-[410px] overflow-hidden p-5 sm:p-6 text-center">
          <div className="overflow-hidden rounded-t-[240px] rounded-b-2xl border border-[#D7BB83] shadow-md">
            <img
              src={loveStoryPhoto}
              alt={`Kisah Cinta ${brideNick} & ${groomNick}`}
              loading="lazy"
              decoding="async"
              className="w-full aspect-[3/4] object-cover object-center transition-transform duration-700 hover:scale-105"
            />
          </div>

          <div className="mt-6 px-2 pb-3">
            <div className="inline-flex items-center gap-1.5 text-[#831919]">
              <Heart className="w-4 h-4 fill-[#831919]" />
              <span className="font-display text-xs font-semibold tracking-[0.2em] uppercase">
                Our Love Story
              </span>
            </div>
            <h3 className="mt-1 font-pinyon text-4xl text-[#5A0000]">Langkah Menuju Abadi</h3>
            <GoldDividerSVG className="w-36 h-5 mx-auto my-2" />

            <div className="mt-3 space-y-3 font-body text-xs sm:text-[13px] leading-relaxed text-[#5A0000]/90">
              {WEDDING_CONFIG.loveStory.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </Reveal3D>
    </section>
  );
};
