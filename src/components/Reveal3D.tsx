import React, { useEffect, useRef, useState } from 'react';

type RevealVariant = 'fade-up' | 'zoom-in' | 'flip-up';
type RevealDirection = 'below' | 'above';

interface Reveal3DProps {
  children: React.ReactNode;
  variant?: RevealVariant;
  delayMs?: number;
  durationMs?: number;
  once?: boolean;
  className?: string;
}

const INNER_TOKEN_RE = /^(flex|flex-col|flex-row|items-|justify-|gap-|text-)/;

function splitContainerClasses(className: string) {
  const outer: string[] = [];
  const inner: string[] = [];
  for (const token of className.trim().split(/\s+/).filter(Boolean)) {
    if (INNER_TOKEN_RE.test(token)) {
      inner.push(token);
    } else {
      outer.push(token);
    }
  }
  return {
    outerClass: outer.join(' '),
    innerClass: inner.join(' '),
  };
}

export const Reveal3D: React.FC<Reveal3DProps> = ({
  children,
  variant = 'fade-up',
  delayMs = 0,
  durationMs = 850,
  once = false,
  className = '',
}) => {
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [fromDir, setFromDir] = useState<RevealDirection>('below');

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const isTall = entry.boundingClientRect.height > window.innerHeight * 0.65;
            if (entry.intersectionRatio >= 0.05 || isTall) {
              setVisible(true);
              if (once) {
                observer.unobserve(entry.target);
              }
            }
          } else if (!once) {
            setFromDir(entry.boundingClientRect.top < 0 ? 'above' : 'below');
            setVisible(false);
          }
        });
      },
      { threshold: [0, 0.06] }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [once]);

  const { outerClass, innerClass } = splitContainerClasses(className);
  const hiddenClass = `reveal-${variant}-hidden-${fromDir}`;

  return (
    <div ref={sentinelRef} className={outerClass}>
      <div
        style={{
          transitionDuration: visible ? `${durationMs}ms` : '120ms',
          transitionDelay: visible ? `${delayMs}ms` : '0ms',
        }}
        className={`w-full reveal-3d-base ${visible ? 'reveal-visible' : hiddenClass} ${innerClass}`}
      >
        {children}
      </div>
    </div>
  );
};
