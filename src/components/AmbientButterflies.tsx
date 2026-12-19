import React from 'react';

interface AmbientButterfliesProps {
  enabled: boolean;
  reducedMotion: boolean;
}

interface ButterflySpec {
  id: string;
  top: string;
  left?: string;
  size: number;
  flightClass: 'ambient-bf-a' | 'ambient-bf-b' | 'ambient-bf-c';
  duration: string;
  delay: string;
  flapDuration: string;
  tip: string;
  mid: string;
  inner: string;
  lower: string;
  glow: string;
}

const BUTTERFLIES: ButterflySpec[] = [
  {
    id: 'bf-rose',
    top: '18%',
    size: 36,
    flightClass: 'ambient-bf-a',
    duration: '26s',
    delay: '0s',
    flapDuration: '0.34s',
    tip: '#C83B74',
    mid: '#F49AC0',
    inner: '#FFF2F7',
    lower: '#FAD3E4',
    glow: 'rgba(244, 154, 192, 0.45)',
  },
  {
    id: 'bf-maroon',
    top: '56%',
    size: 30,
    flightClass: 'ambient-bf-b',
    duration: '31s',
    delay: '-9s',
    flapDuration: '0.38s',
    tip: '#7D1E4B',
    mid: '#C45582',
    inner: '#FBE5EE',
    lower: '#E7A9C3',
    glow: 'rgba(163, 56, 98, 0.35)',
  },
  {
    id: 'bf-gold',
    top: '36%',
    size: 32,
    flightClass: 'ambient-bf-b',
    duration: '28s',
    delay: '-4s',
    flapDuration: '0.32s',
    tip: '#B58D44',
    mid: '#E8CB88',
    inner: '#FFFBEF',
    lower: '#F6E5BD',
    glow: 'rgba(212, 178, 111, 0.45)',
  },
  {
    id: 'bf-blush',
    top: '76%',
    left: '8%',
    size: 28,
    flightClass: 'ambient-bf-c',
    duration: '24s',
    delay: '-6s',
    flapDuration: '0.35s',
    tip: '#D46E96',
    mid: '#F7C2D6',
    inner: '#FFFFFF',
    lower: '#FCE6EF',
    glow: 'rgba(242, 191, 211, 0.5)',
  },
  {
    id: 'bf-plum',
    top: '82%',
    left: '82%',
    size: 34,
    flightClass: 'ambient-bf-c',
    duration: '29s',
    delay: '-14s',
    flapDuration: '0.39s',
    tip: '#943561',
    mid: '#E092B3',
    inner: '#FFF0F6',
    lower: '#F4C9DC',
    glow: 'rgba(196, 85, 130, 0.38)',
  },
  {
    id: 'bf-champagne',
    top: '8%',
    size: 26,
    flightClass: 'ambient-bf-a',
    duration: '34s',
    delay: '-17s',
    flapDuration: '0.33s',
    tip: '#C19A53',
    mid: '#F0D5A3',
    inner: '#FFFDF7',
    lower: '#F9E8C8',
    glow: 'rgba(212, 178, 111, 0.42)',
  },
];

const GOLD_MOTES = Array.from({ length: 16 }).map((_, i) => ({
  id: `mote-${i}`,
  left: `${((i * 23 + 7) % 92) + 4}%`,
  top: `${((i * 31 + 11) % 88) + 6}%`,
  size: (i % 3) + 2.5,
  duration: `${5 + (i % 4) * 1.4}s`,
  delay: `${-(i * 0.7).toFixed(1)}s`,
  dx: `${i % 2 === 0 ? 12 : -12}px`,
}));

/**
 * Lightweight, GPU-accelerated ambient butterfly & floating gold sparkle layer
 * spanning the entire invitation page without intercepting any user interaction.
 */
export const AmbientButterflies: React.FC<AmbientButterfliesProps> = ({
  enabled,
  reducedMotion,
}) => {
  if (!enabled || reducedMotion) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[25] overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle floating champagne-gold sparkle motes */}
      {GOLD_MOTES.map((m) => (
        <span
          key={m.id}
          className="ambient-mote absolute rounded-full"
          style={
            {
              left: m.left,
              top: m.top,
              width: `${m.size}px`,
              height: `${m.size}px`,
              background:
                'radial-gradient(circle, #FFF9E6 0%, #D9B467 65%, transparent 100%)',
              boxShadow: '0 0 8px 1px rgba(212, 178, 111, 0.45)',
              animationDuration: m.duration,
              animationDelay: m.delay,
              '--mote-dx': m.dx,
            } as React.CSSProperties
          }
        />
      ))}

      {/* Delicate translucent drifting butterflies */}
      {BUTTERFLIES.map((bf) => (
        <div
          key={bf.id}
          className={`${bf.flightClass} absolute`}
          style={{
            top: bf.top,
            left: bf.left ?? '0%',
            width: bf.size,
            height: bf.size * 0.82,
            animationDuration: bf.duration,
            animationDelay: bf.delay,
            perspective: '260px',
          }}
        >
          <svg
            viewBox="0 0 80 64"
            fill="none"
            className="h-full w-full"
            style={{ filter: `drop-shadow(0 3px 8px ${bf.glow})` }}
          >
            <defs>
              <linearGradient id={`amb-up-${bf.id}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor={bf.inner} stopOpacity="0.88" />
                <stop offset="52%" stopColor={bf.mid} stopOpacity="0.8" />
                <stop offset="100%" stopColor={bf.tip} stopOpacity="0.78" />
              </linearGradient>
              <linearGradient id={`amb-lo-${bf.id}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor={bf.inner} stopOpacity="0.85" />
                <stop offset="60%" stopColor={bf.lower} stopOpacity="0.78" />
                <stop offset="100%" stopColor={bf.mid} stopOpacity="0.72" />
              </linearGradient>
            </defs>
            <g className="ambient-wing-l" style={{ animationDuration: bf.flapDuration }}>
              <path
                d="M39 30C27 6 3 5 6 24C8 39 24 39 39 32Z"
                fill={`url(#amb-up-${bf.id})`}
                stroke="#D4B26F"
                strokeWidth="0.95"
              />
              <path
                d="M39 34C25 36 13 48 21 57C30 63 38 50 39 35Z"
                fill={`url(#amb-lo-${bf.id})`}
                stroke="#D4B26F"
                strokeWidth="0.85"
              />
            </g>
            <g className="ambient-wing-r" style={{ animationDuration: bf.flapDuration }}>
              <path
                d="M41 30C53 6 77 5 74 24C72 39 56 39 41 32Z"
                fill={`url(#amb-up-${bf.id})`}
                stroke="#D4B26F"
                strokeWidth="0.95"
              />
              <path
                d="M41 34C55 36 67 48 59 57C50 63 42 50 41 35Z"
                fill={`url(#amb-lo-${bf.id})`}
                stroke="#D4B26F"
                strokeWidth="0.85"
              />
            </g>
            <ellipse cx="40" cy="34" rx="1.9" ry="11" fill="#8C6232" opacity="0.85" />
            <path d="M39 22Q36 14 32 13" stroke="#C9A45C" strokeWidth="0.9" strokeLinecap="round" />
            <path d="M41 22Q44 14 48 13" stroke="#C9A45C" strokeWidth="0.9" strokeLinecap="round" />
          </svg>
        </div>
      ))}
    </div>
  );
};
