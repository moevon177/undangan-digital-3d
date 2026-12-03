import React from 'react';
import { WEDDING_CONFIG } from '../data/weddingConfig';

interface Butterfly3DProps {
  className?: string;
  size?: number;
  flapSpeedMs?: number;
  tiltDeg?: number;
}

/**
 * Real fine-art watercolor butterfly (prop-butterfly-pink.png) split into
 * independent 3D-flapping left and right wings using CSS preserve-3d.
 */
export const Butterfly3D: React.FC<Butterfly3DProps> = ({
  className = '',
  size = 40,
  flapSpeedMs = 250,
  tiltDeg = 0,
}) => {
  const height = Math.round(size * 0.74);

  return (
    <div
      className={`pointer-events-none select-none ${className}`}
      style={{
        width: size,
        height,
        perspective: '240px',
        transformStyle: 'preserve-3d',
        transform: `rotate(${tiltDeg}deg)`,
      }}
      aria-hidden="true"
    >
      <div className="relative w-full h-full" style={{ transformStyle: 'preserve-3d' }}>
        {/* Left Wing */}
        <img
          src={WEDDING_CONFIG.assets.butterflyPink}
          alt=""
          className="absolute inset-0 w-full h-full object-contain origin-center drop-shadow-[0_2px_4px_rgba(58,5,13,0.25)]"
          style={{
            clipPath: 'inset(0 50% 0 0)',
            animation: `butterflyLeftFlap ${flapSpeedMs}ms ease-in-out infinite alternate`,
            transformStyle: 'preserve-3d',
          }}
        />
        {/* Right Wing */}
        <img
          src={WEDDING_CONFIG.assets.butterflyPink}
          alt=""
          className="absolute inset-0 w-full h-full object-contain origin-center drop-shadow-[0_2px_4px_rgba(58,5,13,0.25)]"
          style={{
            clipPath: 'inset(0 0 0 50%)',
            animation: `butterflyRightFlap ${flapSpeedMs}ms ease-in-out infinite alternate`,
            transformStyle: 'preserve-3d',
          }}
        />
      </div>
    </div>
  );
};
