import React, { useEffect, useMemo } from 'react';

interface PetalShowerProps {
  showerKey: number;
  reducedMotion: boolean;
  onComplete?: () => void;
}

const PETAL_COLORS = [
  { fill: '#FAD1E1', highlight: '#FFF5F9', shadow: 'rgba(200,90,130,0.22)' }, // Soft blush pink
  { fill: '#E87FA8', highlight: '#FFD6E6', shadow: 'rgba(163,56,98,0.25)' }, // Rose pink
  { fill: '#8A1E48', highlight: '#D05A84', shadow: 'rgba(93,13,52,0.28)' }, // Deep maroon/plum
  { fill: '#F0D9A3', highlight: '#FFF9E8', shadow: 'rgba(181,141,68,0.26)' }, // Subtle champagne gold
  { fill: '#F4A6C5', highlight: '#FFEBF3', shadow: 'rgba(180,67,109,0.22)' }, // Petal pink
];

const PETAL_COUNT = 32;

/**
 * Lightweight, GPU-accelerated falling flower petal shower triggered when
 * the guest opens the invitation via "TAP TO OPEN".
 */
export const PetalShower: React.FC<PetalShowerProps> = ({
  showerKey,
  reducedMotion,
  onComplete,
}) => {
  const petals = useMemo(() => {
    // Deterministic seeded scatter keyed by showerKey for natural fresh variation per open
    const rand = (seed: number) => {
      const x = Math.sin(seed * 127.1 + showerKey * 311.7) * 43758.5453;
      return x - Math.floor(x);
    };

    return Array.from({ length: PETAL_COUNT }).map((_, i) => {
      const r1 = rand(i * 3 + 1);
      const r2 = rand(i * 3 + 2);
      const r3 = rand(i * 3 + 3);
      const r4 = rand(i * 3 + 4);
      const dir = r3 > 0.5 ? 1 : -1;
      const color = PETAL_COLORS[i % PETAL_COLORS.length];

      return {
        id: `${showerKey}-${i}`,
        left: 2 + r1 * 96,
        size: 13 + r2 * 13,
        delay: r4 * 2.4,
        duration: 4.5 + r2 * 2.8,
        swayA: `${dir * (22 + r1 * 34)}px`,
        swayB: `${-dir * (24 + r3 * 36)}px`,
        swayC: `${dir * (14 + r4 * 32)}px`,
        color,
      };
    });
  }, [showerKey]);

  useEffect(() => {
    if (reducedMotion || showerKey === 0) return;
    const timer = window.setTimeout(() => {
      onComplete?.();
    }, 9800);
    return () => window.clearTimeout(timer);
  }, [showerKey, reducedMotion, onComplete]);

  if (reducedMotion || showerKey === 0) return null;

  return (
    <div
      key={showerKey}
      className="pointer-events-none fixed inset-0 z-[60] overflow-hidden"
      aria-hidden="true"
    >
      {petals.map((p) => (
        <span
          key={p.id}
          className="shower-petal"
          style={
            {
              left: `${p.left}%`,
              width: `${p.size}px`,
              height: `${p.size * 1.18}px`,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
              '--sway-a': p.swayA,
              '--sway-b': p.swayB,
              '--sway-c': p.swayC,
              filter: `drop-shadow(0 3px 6px ${p.color.shadow})`,
            } as React.CSSProperties
          }
        >
          <svg viewBox="0 0 28 34" fill="none" className="h-full w-full">
            <defs>
              <radialGradient id={`sp-${p.id}`} cx="38%" cy="30%" r="72%">
                <stop offset="0%" stopColor={p.color.highlight} stopOpacity="0.96" />
                <stop offset="65%" stopColor={p.color.fill} stopOpacity="0.94" />
                <stop offset="100%" stopColor={p.color.fill} stopOpacity="0.82" />
              </radialGradient>
            </defs>
            <path
              d="M14 2C21 5 27 14 25 23C23 30 17 33 14 33C11 33 5 30 3 23C1 14 7 5 14 2Z"
              fill={`url(#sp-${p.id})`}
            />
            <path
              d="M14 6C15 14 14 22 14 30"
              stroke={p.color.highlight}
              strokeOpacity="0.45"
              strokeWidth="0.7"
            />
          </svg>
        </span>
      ))}
    </div>
  );
};
