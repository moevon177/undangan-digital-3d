import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import { WEDDING_CONFIG } from '../data/weddingConfig';
import { GoldDividerSVG } from './OrnamentSVGs';
import { Reveal3D } from './Reveal3D';

export const GallerySection: React.FC = () => {
  const items = WEDDING_CONFIG.gallery;
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIdx === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIdx(null);
      if (e.key === 'ArrowRight') setSelectedIdx((prev) => (prev === null ? 0 : (prev + 1) % items.length));
      if (e.key === 'ArrowLeft')
        setSelectedIdx((prev) => (prev === null ? 0 : (prev - 1 + items.length) % items.length));
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIdx, items.length]);

  const activePhoto = selectedIdx !== null ? items[selectedIdx] : null;

  return (
    <section
      id="galeri"
      className="relative py-14 px-5 z-10"
      style={{
        background: 'radial-gradient(circle at top center, #C9B497 0%, #A38F72 100%)',
      }}
    >
      <Reveal3D variant="fade-up" className="text-center mb-8">
        <h3 className="font-pinyon text-[48px] leading-none text-[#5A0000]">Our Gallery</h3>
        <GoldDividerSVG className="w-36 h-5 mx-auto mt-2" />
        <p className="mt-2 font-body text-xs text-[#4C030A]/85">
          Ketuk foto untuk memperbesar kenangan kami
        </p>
      </Reveal3D>

      <div className="grid grid-cols-2 gap-3 max-w-[440px] mx-auto">
        {items.map((item, idx) => (
          <Reveal3D
            key={item.id}
            variant="zoom-in"
            delayMs={idx * 60}
            className={idx === 0 ? 'col-span-2' : 'col-span-1'}
          >
            <button
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className="group relative block w-full overflow-hidden rounded-2xl border-2 border-[#E0C387] bg-[#360308] shadow-lg cursor-pointer"
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                className={`w-full object-cover object-center transition-transform duration-700 group-hover:scale-105 ${
                  idx === 0 ? 'aspect-[4/3]' : 'aspect-[3/4]'
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2a0206]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-3 text-left">
                <span className="font-body text-[11px] text-[#FFF4DF] line-clamp-1">
                  {item.caption || item.alt}
                </span>
                <ZoomIn className="w-4 h-4 text-[#E0C387] shrink-0" />
              </div>
            </button>
          </Reveal3D>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activePhoto && selectedIdx !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          onClick={() => setSelectedIdx(null)}
        >
          <button
            type="button"
            aria-label="Tutup galeri"
            onClick={() => setSelectedIdx(null)}
            className="absolute top-4 right-4 rounded-full bg-white/15 p-2.5 text-white hover:bg-white/25 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            aria-label="Foto sebelumnya"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIdx((selectedIdx - 1 + items.length) % items.length);
            }}
            className="absolute left-3 sm:left-6 rounded-full bg-white/15 p-2.5 text-white hover:bg-white/25 transition cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div
            className="max-w-lg w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activePhoto.src}
              alt={activePhoto.alt}
              className="max-h-[78vh] w-auto rounded-2xl border-2 border-[#D7BB83] object-contain shadow-2xl"
            />
            {activePhoto.caption && (
              <p className="mt-3 font-body text-sm text-[#F7E5C8] text-center">
                {activePhoto.caption}
              </p>
            )}
          </div>

          <button
            type="button"
            aria-label="Foto berikutnya"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIdx((selectedIdx + 1) % items.length);
            }}
            className="absolute right-3 sm:right-6 rounded-full bg-white/15 p-2.5 text-white hover:bg-white/25 transition cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </section>
  );
};
