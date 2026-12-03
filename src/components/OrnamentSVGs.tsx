import React from 'react';

export const GununganWayangSVG: React.FC<{ className?: string }> = ({
  className = 'w-44 h-auto',
}) => (
  <svg
    viewBox="0 0 240 420"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="gununganGrad" x1="120" y1="10" x2="120" y2="395" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFF7EA" />
        <stop offset="55%" stopColor="#E9D5B5" />
        <stop offset="100%" stopColor="#D7BB83" />
      </linearGradient>
    </defs>
    {/* Outer Gunungan silhouette */}
    <path
      d="M120 12 C136 62, 165 112, 194 176 C216 225, 224 275, 206 322 C194 352, 160 364, 120 364 C80 364, 46 352, 34 322 C16 275, 24 225, 46 176 C75 112, 104 62, 120 12 Z"
      fill="url(#gununganGrad)"
      stroke="#A78D59"
      strokeWidth="3"
    />
    {/* Handle */}
    <rect x="115" y="364" width="10" height="44" rx="5" fill="#E0C387" />
    {/* Inner filigree tree of life */}
    <path
      d="M120 38 C132 82, 155 124, 180 180 C197 220, 204 265, 190 304 C180 330, 152 342, 120 342 C88 342, 60 330, 50 304 C36 265, 43 220, 60 180 C85 124, 108 82, 120 38 Z"
      fill="#4C030A"
      fillOpacity="0.92"
      stroke="#D7BB83"
      strokeWidth="2"
    />
    {/* Central Kalpataru trunk */}
    <path d="M120 74 V332" stroke="#E0C387" strokeWidth="4" strokeLinecap="round" />
    {/* Ornate symmetric branches */}
    <path
      d="M120 130 C98 118, 86 135, 76 154 M120 130 C142 118, 154 135, 164 154
         M120 180 C90 165, 72 182, 60 212 M120 180 C150 165, 168 182, 180 212
         M120 232 C84 218, 65 236, 54 268 M120 232 C156 218, 175 236, 186 268"
      stroke="#FFF3DF"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    {/* Javanese Joglo gate motif at base of Gunungan */}
    <path
      d="M84 332 V282 L120 260 L156 282 V332 Z"
      fill="#8A1B26"
      stroke="#E0C387"
      strokeWidth="2"
    />
    <rect x="106" y="294" width="28" height="38" rx="14" fill="#FFF7EA" stroke="#D7BB83" strokeWidth="1.5" />
    {/* Floral medallions */}
    <circle cx="120" cy="100" r="8" fill="#E0C387" />
    <circle cx="92" cy="196" r="6" fill="#E0C387" />
    <circle cx="148" cy="196" r="6" fill="#E0C387" />
    <circle cx="80" cy="252" r="7" fill="#FFF3DF" />
    <circle cx="160" cy="252" r="7" fill="#FFF3DF" />
  </svg>
);

export const WeddingRingsSVG: React.FC<{ className?: string }> = ({
  className = 'w-12 h-12',
}) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="25" cy="36" r="14" stroke="#5A0000" strokeWidth="2.6" />
    <circle cx="39" cy="36" r="14" stroke="#A78D59" strokeWidth="2.6" />
    <path d="M25 14 L29 20 L25 23 L21 20 Z" fill="#D7BB83" stroke="#5A0000" strokeWidth="1.4" />
    <path d="M16 14 L18 17 M34 14 L32 17 M25 9 V12" stroke="#A78D59" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

export const GoldDividerSVG: React.FC<{ className?: string }> = ({
  className = 'w-44 h-6 mx-auto',
}) => (
  <svg
    viewBox="0 0 220 28"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path d="M8 14 H86 M134 14 H212" stroke="#D7BB83" strokeWidth="1.3" strokeLinecap="round" />
    <path
      d="M110 4 L120 14 L110 24 L100 14 Z"
      fill="#831919"
      stroke="#D7BB83"
      strokeWidth="1.5"
    />
    <circle cx="92" cy="14" r="2.5" fill="#D7BB83" />
    <circle cx="128" cy="14" r="2.5" fill="#D7BB83" />
  </svg>
);

export const BatikKawungOverlay: React.FC<{ className?: string; opacity?: number }> = ({
  className = 'absolute inset-0 pointer-events-none',
  opacity = 0.08,
}) => (
  <svg
    className={className}
    style={{ opacity }}
    width="100%"
    height="100%"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <defs>
      <pattern id="kawungPattern" width="48" height="48" patternUnits="userSpaceOnUse">
        <ellipse cx="24" cy="12" rx="7" ry="11" fill="none" stroke="#D7BB83" strokeWidth="1.2" />
        <ellipse cx="24" cy="36" rx="7" ry="11" fill="none" stroke="#D7BB83" strokeWidth="1.2" />
        <ellipse cx="12" cy="24" rx="11" ry="7" fill="none" stroke="#D7BB83" strokeWidth="1.2" />
        <ellipse cx="36" cy="24" rx="11" ry="7" fill="none" stroke="#D7BB83" strokeWidth="1.2" />
        <circle cx="24" cy="24" r="2.5" fill="#D7BB83" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#kawungPattern)" />
  </svg>
);

export const WayangKulitSVG: React.FC<{ className?: string; variant?: 'gold' | 'ivory' }> = ({
  className = 'w-28 h-auto',
  variant = 'gold',
}) => {
  const fillMain = variant === 'gold' ? '#8B5A2B' : '#F4EAD8';
  const fillHighlight = variant === 'gold' ? '#E0C387' : '#D7BB83';
  const strokeMain = variant === 'gold' ? '#5A3211' : '#8A6D3B';

  return (
    <svg
      viewBox="0 0 180 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Ornate Crown (Mahkota & Gelung Supit Urang) */}
      <path
        d="M84 18 C54 14, 34 38, 42 64 C48 82, 68 74, 72 60 C60 66, 54 52, 64 42 C72 34, 92 40, 96 58 L108 56 C108 34, 98 20, 84 18 Z"
        fill={fillHighlight}
        stroke={strokeMain}
        strokeWidth="2.2"
      />
      <path
        d="M90 52 L116 44 L110 64 L126 60 L114 78 L92 78 Z"
        fill={fillMain}
        stroke={fillHighlight}
        strokeWidth="1.6"
      />
      {/* Head & Classic Wayang Side Profile */}
      <path
        d="M84 68 C74 70, 72 82, 76 92 L112 96 C122 92, 134 86, 136 82 C128 80, 122 76, 118 70 Z"
        fill={fillHighlight}
        stroke={strokeMain}
        strokeWidth="2"
      />
      {/* Ear Ornament (Sumping) */}
      <path
        d="M72 72 C60 68, 56 88, 68 94 C74 96, 78 88, 76 78 Z"
        fill={fillMain}
        stroke={fillHighlight}
        strokeWidth="1.5"
      />
      {/* Torso & Dodot Batik Skirt */}
      <path
        d="M74 94 C64 114, 62 146, 68 176 L112 176 C122 146, 120 116, 108 96 Z"
        fill={fillMain}
        stroke={fillHighlight}
        strokeWidth="2.2"
      />
      {/* Necklace & Filigree Chest */}
      <path
        d="M78 100 C88 118, 100 118, 106 100 M74 116 C88 134, 104 134, 112 116"
        stroke={fillHighlight}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Slender Extended Wayang Arm */}
      <path
        d="M110 104 L148 134 L166 172 L158 176 L140 142 L106 116 Z"
        fill={fillHighlight}
        stroke={strokeMain}
        strokeWidth="1.8"
      />
      <path
        d="M68 112 L38 148 L24 190 L32 194 L46 154 L72 126 Z"
        fill={fillHighlight}
        stroke={strokeMain}
        strokeWidth="1.8"
      />
      {/* Flowing Lower Kain & Gapit Rod */}
      <path
        d="M66 176 L54 236 L124 236 L114 176 Z"
        fill={fillMain}
        stroke={fillHighlight}
        strokeWidth="2"
      />
      <circle cx="90" cy="144" r="6" fill={fillHighlight} />
      <circle cx="90" cy="202" r="7" fill={fillHighlight} />
      <rect x="88" y="236" width="4" height="36" rx="2" fill={fillHighlight} />
    </svg>
  );
};
