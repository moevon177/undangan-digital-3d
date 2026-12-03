import React, { useEffect, useState } from 'react';
import { WEDDING_CONFIG } from '../data/weddingConfig';

export const SlideshowSection: React.FC = () => {
  const images = WEDDING_CONFIG.slideshowImages;
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, 4800);
    return () => window.clearInterval(id);
  }, [images.length]);

  return (
    <section className="relative h-[430px] sm:h-[490px] w-full overflow-hidden bg-[#2b0206] z-10">
      {images.map((src, idx) => (
        <img
          key={src}
          src={src}
          alt={`Momen Prewedding ${idx + 1}`}
          loading="lazy"
          decoding="async"
          className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-1000 ease-in-out ${
            idx === activeIndex ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
          }`}
        />
      ))}

      {/* Top & Bottom Vignettes matching Memonika Maroon Blend */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#4C030A] to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#4C030A] via-[#4C030A]/60 to-transparent" />

      {/* Subtle Slide Indicator Dots */}
      <div className="absolute bottom-5 inset-x-0 flex justify-center gap-2 z-10">
        {images.map((src, idx) => (
          <button
            key={src}
            type="button"
            aria-label={`Slide ${idx + 1}`}
            onClick={() => setActiveIndex(idx)}
            className={`h-1.5 rounded-full transition-all cursor-pointer ${
              idx === activeIndex ? 'w-6 bg-[#E0C387]' : 'w-1.5 bg-white/50'
            }`}
          />
        ))}
      </div>
    </section>
  );
};
