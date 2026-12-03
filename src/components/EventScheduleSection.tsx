import React from 'react';
import { Clock, MapPin } from 'lucide-react';
import { WEDDING_CONFIG } from '../data/weddingConfig';
import { BatikKawungOverlay, GoldDividerSVG } from './OrnamentSVGs';
import { Reveal3D } from './Reveal3D';

export const EventScheduleSection: React.FC = () => {
  const { akad, resepsi, venueName, venueAddress, mapsUrl } = WEDDING_CONFIG.event;
  const { backdropArtwork } = WEDDING_CONFIG.couple;

  const events = [akad, resepsi];

  return (
    <section id="acara" className="relative py-12 px-5 bg-[#4C030A] z-10 space-y-10">
      {events.map((ev, index) => (
        <Reveal3D key={ev.title} variant="flip-up" delayMs={index * 120}>
          <div className="pill-arch-card relative mx-auto max-w-[400px] px-7 py-16 text-center overflow-hidden">
            <BatikKawungOverlay opacity={0.05} />
            <img
              src={backdropArtwork}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.12] mix-blend-multiply"
            />

            <div className="relative z-10 flex flex-col items-center">
              <h3 className="font-pinyon text-[48px] leading-none text-[#5A0000]">{ev.title}</h3>
              <p className="mt-3 font-body text-xs text-[#831919]">Insya Allah akan dilaksanakan pada:</p>

              <p className="mt-3 font-display text-xl font-bold text-[#5A0000] tracking-wide">
                {ev.date}
              </p>

              <div className="mt-1.5 inline-flex items-center gap-1.5 font-body text-sm font-semibold text-[#831919]">
                <Clock className="w-4 h-4 text-[#A78D59]" />
                <span>{ev.time}</span>
              </div>

              <div className="my-5 w-full">
                <GoldDividerSVG className="w-36 h-5 mx-auto" />
              </div>

              <MapPin className="w-7 h-7 text-[#5A0000] fill-[#5A0000]/15 mb-2" />
              <p className="font-display text-lg font-bold text-[#5A0000]">{venueName}</p>
              <p className="mt-1.5 font-body text-xs leading-relaxed text-[#5A0000]/85 max-w-[260px]">
                {venueAddress}
              </p>

              <a
                href={mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full px-6 py-2.5 btn-maroon-gold font-body text-xs font-medium tracking-wide"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>Google Maps</span>
              </a>
            </div>
          </div>
        </Reveal3D>
      ))}
    </section>
  );
};
