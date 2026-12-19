import React from 'react';

export const GoldDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
    <span className="h-px w-12 sm:w-24 bg-gradient-to-r from-transparent via-gold-champagne to-gold-antique" />
    <svg width="42" height="20" viewBox="0 0 42 20" fill="none" className="shrink-0">
      <path
        d="M21 2C23 7 27 9 33 10C27 11 23 13 21 18C19 13 15 11 9 10C15 9 19 7 21 2Z"
        fill="url(#dividerGold)"
      />
      <circle cx="4" cy="10" r="1.8" fill="#D4B26F" />
      <circle cx="38" cy="10" r="1.8" fill="#D4B26F" />
      <circle cx="21" cy="10" r="2.2" fill="#FFFDFB" stroke="#B58D44" strokeWidth="1" />
      <defs>
        <linearGradient id="dividerGold" x1="9" y1="2" x2="33" y2="18" gradientUnits="userSpaceOnUse">
          <stop stopColor="#EBD7A7" />
          <stop offset="0.5" stopColor="#C9A45C" />
          <stop offset="1" stopColor="#9D7632" />
        </linearGradient>
      </defs>
    </svg>
    <span className="h-px w-12 sm:w-24 bg-gradient-to-l from-transparent via-gold-champagne to-gold-antique" />
  </div>
);

export const LotusMotif: React.FC<{ className?: string; size?: number }> = ({
  className = '',
  size = 64,
}) => (
  <svg
    width={size}
    height={size * 0.62}
    viewBox="0 0 120 74"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="lotusPetalMain" x1="60" y1="6" x2="60" y2="66" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FCE6EE" />
        <stop offset="0.55" stopColor="#EBA5C0" />
        <stop offset="1" stopColor="#C85A82" />
      </linearGradient>
      <linearGradient id="lotusPetalSide" x1="20" y1="20" x2="100" y2="68" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FFF0F5" />
        <stop offset="0.6" stopColor="#F2BFD3" />
        <stop offset="1" stopColor="#D46E96" />
      </linearGradient>
      <linearGradient id="lotusGold" x1="30" y1="62" x2="90" y2="62" gradientUnits="userSpaceOnUse">
        <stop stopColor="#EBD7A7" />
        <stop offset="0.5" stopColor="#C9A45C" />
        <stop offset="1" stopColor="#A67E38" />
      </linearGradient>
    </defs>
    <path
      d="M60 62C42 62 18 56 8 38C24 38 44 45 60 62Z"
      fill="url(#lotusPetalSide)"
      stroke="#C9A45C"
      strokeWidth="0.8"
    />
    <path
      d="M60 62C78 62 102 56 112 38C96 38 76 45 60 62Z"
      fill="url(#lotusPetalSide)"
      stroke="#C9A45C"
      strokeWidth="0.8"
    />
    <path
      d="M60 60C44 52 28 36 28 18C43 24 54 39 60 60Z"
      fill="url(#lotusPetalSide)"
      stroke="#C9A45C"
      strokeWidth="0.8"
    />
    <path
      d="M60 60C76 52 92 36 92 18C77 24 66 39 60 60Z"
      fill="url(#lotusPetalSide)"
      stroke="#C9A45C"
      strokeWidth="0.8"
    />
    <path
      d="M60 60C46 43 44 20 60 5C76 20 74 43 60 60Z"
      fill="url(#lotusPetalMain)"
      stroke="#B58D44"
      strokeWidth="1"
    />
    <path d="M24 66Q60 74 96 66" stroke="url(#lotusGold)" strokeWidth="1.6" strokeLinecap="round" />
    <circle cx="60" cy="60" r="3" fill="#EBD7A7" stroke="#9D7632" strokeWidth="0.8" />
  </svg>
);

export const CornerFiligree: React.FC<{
  position: 'tl' | 'tr' | 'bl' | 'br';
  className?: string;
}> = ({ position, className = '' }) => {
  const rotateMap = {
    tl: 'rotate(0)',
    tr: 'scaleX(-1)',
    bl: 'scaleY(-1)',
    br: 'scale(-1, -1)',
  };

  return (
    <svg
      width="88"
      height="88"
      viewBox="0 0 88 88"
      fill="none"
      style={{ transform: rotateMap[position] }}
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M6 82V26C6 15 15 6 26 6H82"
        stroke="#C9A45C"
        strokeWidth="1.2"
        strokeOpacity="0.65"
      />
      <path
        d="M12 68V28C12 19 19 12 28 12H68"
        stroke="#E698B6"
        strokeWidth="0.9"
        strokeOpacity="0.55"
      />
      <path
        d="M14 14C24 14 30 20 30 28C22 28 14 22 14 14Z"
        fill="#F9DCE8"
        stroke="#C9A45C"
        strokeWidth="0.8"
      />
      <path
        d="M30 14C34 10 40 10 44 14C40 18 34 18 30 14Z"
        fill="#F2BFD3"
        fillOpacity="0.8"
      />
      <path
        d="M14 30C10 34 10 40 14 44C18 40 18 34 14 30Z"
        fill="#F2BFD3"
        fillOpacity="0.8"
      />
      <circle cx="14" cy="14" r="2.6" fill="#C9A45C" />
      <circle cx="52" cy="12" r="1.4" fill="#C9A45C" fillOpacity="0.7" />
      <circle cx="12" cy="52" r="1.4" fill="#C9A45C" fillOpacity="0.7" />
    </svg>
  );
};

export const FloralCornerSprig: React.FC<{ className?: string; flip?: boolean }> = ({
  className = '',
  flip = false,
}) => (
  <svg
    viewBox="0 0 260 220"
    fill="none"
    style={{
      ...(flip ? { transform: 'scaleX(-1)' } : {}),
      filter: 'drop-shadow(0 12px 22px rgba(125, 30, 75, 0.14))',
    }}
    className={`pointer-events-none select-none ${className}`}
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="velvetOuter" cx="42%" cy="32%" r="68%">
        <stop offset="0%" stopColor="#FFF7FA" />
        <stop offset="48%" stopColor="#F5C0D6" />
        <stop offset="88%" stopColor="#D6759D" />
        <stop offset="100%" stopColor="#A9426C" />
      </radialGradient>
      <radialGradient id="velvetMid" cx="45%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#FFEBF2" />
        <stop offset="45%" stopColor="#EA95B7" />
        <stop offset="92%" stopColor="#B83F6E" />
        <stop offset="100%" stopColor="#8C234E" />
      </radialGradient>
      <radialGradient id="velvetCore" cx="40%" cy="30%" r="72%">
        <stop offset="0%" stopColor="#F8BED5" />
        <stop offset="55%" stopColor="#C13B70" />
        <stop offset="100%" stopColor="#6D123A" />
      </radialGradient>
      <radialGradient id="blushBud" cx="45%" cy="30%" r="68%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="55%" stopColor="#F8D2E1" />
        <stop offset="100%" stopColor="#C9648B" />
      </radialGradient>
      <linearGradient id="goldStem" x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#EEDBA9" />
        <stop offset="0.5" stopColor="#C9A45C" />
        <stop offset="1" stopColor="#946D28" />
      </linearGradient>
      <linearGradient id="goldLeaf" x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#F8ECcf" stopOpacity="0.92" />
        <stop offset="0.55" stopColor="#DFC281" stopOpacity="0.82" />
        <stop offset="1" stopColor="#B58D44" stopOpacity="0.78" />
      </linearGradient>
      <filter id="petalDepth" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="2" stdDeviation="2.2" floodColor="#7D1E4B" floodOpacity="0.2" />
      </filter>
    </defs>

    {/* Flowing gilded botanical stems */}
    <path
      d="M8 206C38 148 96 90 236 32"
      stroke="url(#goldStem)"
      strokeWidth="2.1"
      strokeLinecap="round"
    />
    <path
      d="M60 144C74 106 104 78 164 56"
      stroke="url(#goldStem)"
      strokeWidth="1.2"
      strokeOpacity="0.65"
    />
    <path
      d="M34 176C68 158 108 134 148 118"
      stroke="url(#goldStem)"
      strokeWidth="1"
      strokeOpacity="0.55"
    />

    {/* Sculpted metallic gold & blush foliage */}
    <g filter="url(#petalDepth)">
      <path
        d="M114 114C138 104 156 112 172 128C146 134 128 126 114 114Z"
        fill="url(#goldLeaf)"
        stroke="#A67E38"
        strokeWidth="0.7"
      />
      <path d="M116 115C134 118 150 122 168 127" stroke="#9B732E" strokeWidth="0.5" opacity="0.55" />
      <path
        d="M162 72C178 48 198 40 220 44C204 64 184 74 162 72Z"
        fill="url(#goldLeaf)"
        stroke="#A67E38"
        strokeWidth="0.7"
      />
      <path
        d="M52 152C30 136 24 114 28 94C48 106 58 128 52 152Z"
        fill="url(#blushBud)"
        fillOpacity="0.82"
        stroke="#C9A45C"
        strokeWidth="0.65"
      />
      <path
        d="M84 62C76 42 82 26 96 14C102 32 96 48 84 62Z"
        fill="url(#goldLeaf)"
        stroke="#B58D44"
        strokeWidth="0.65"
      />
    </g>

    {/* HERO 3D-SHADED LAYERED PINK ROSE */}
    <g transform="translate(82 108)" filter="url(#petalDepth)">
      {/* Outer sculpted petal ring */}
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <path
          key={`out-${deg}`}
          transform={`rotate(${deg})`}
          d="M0 -8C14 -16 26 -30 16 -40C8 -46 -8 -46 -16 -40C-26 -30 -14 -16 0 -8Z"
          fill="url(#velvetOuter)"
          stroke="#FFFFFF"
          strokeOpacity="0.55"
          strokeWidth="0.6"
        />
      ))}
      {/* Mid overlapping spiral ring */}
      {[30, 90, 150, 210, 270, 330].map((deg) => (
        <path
          key={`mid-${deg}`}
          transform={`rotate(${deg})`}
          d="M0 -4C11 -12 20 -22 12 -30C5 -35 -5 -35 -12 -30C-20 -22 -11 -12 0 -4Z"
          fill="url(#velvetMid)"
          stroke="#FCE7F0"
          strokeOpacity="0.45"
          strokeWidth="0.5"
        />
      ))}
      {/* Deep velvet rose heart */}
      {[15, 105, 195, 285].map((deg) => (
        <path
          key={`in-${deg}`}
          transform={`rotate(${deg})`}
          d="M0 0C7 -7 12 -14 7 -19C2 -22 -2 -22 -7 -19C-12 -14 -7 -7 0 0Z"
          fill="url(#velvetCore)"
        />
      ))}
      {/* Golden stamens shimmer */}
      <circle cx="0" cy="0" r="5.5" fill="#7D1E4B" opacity="0.55" />
      <circle cx="0" cy="0" r="3.2" fill="#F3E5C3" stroke="#B58D44" strokeWidth="0.8" />
      <circle cx="-3.5" cy="-2" r="1.2" fill="#E6C67C" />
      <circle cx="3.2" cy="-2.2" r="1.1" fill="#E6C67C" />
      <circle cx="0.6" cy="3.6" r="1.1" fill="#FFF3CF" />
    </g>

    {/* SECONDARY LAYERED BLUSH BLOSSOM */}
    <g transform="translate(152 62) scale(0.74)" filter="url(#petalDepth)">
      {[0, 72, 144, 216, 288].map((deg) => (
        <path
          key={`b-out-${deg}`}
          transform={`rotate(${deg})`}
          d="M0 -6C12 -14 22 -25 13 -34C6 -39 -6 -39 -13 -34C-22 -25 -12 -14 0 -6Z"
          fill="url(#blushBud)"
          stroke="#FFFFFF"
          strokeOpacity="0.6"
          strokeWidth="0.6"
        />
      ))}
      {[36, 108, 180, 252, 324].map((deg) => (
        <path
          key={`b-in-${deg}`}
          transform={`rotate(${deg})`}
          d="M0 -2C8 -8 14 -16 8 -22C3 -25 -3 -25 -8 -22C-14 -16 -8 -8 0 -2Z"
          fill="url(#velvetMid)"
        />
      ))}
      <circle cx="0" cy="0" r="4.2" fill="#F3E5C3" stroke="#B58D44" strokeWidth="0.8" />
    </g>

    {/* TENDER ROSEBUD */}
    <g transform="translate(206 38) scale(0.5)" filter="url(#petalDepth)">
      {[0, 90, 180, 270].map((deg) => (
        <path
          key={`bud-${deg}`}
          transform={`rotate(${deg})`}
          d="M0 -4C10 -10 18 -19 10 -27C4 -32 -4 -32 -10 -27C-18 -19 -10 -10 0 -4Z"
          fill="url(#velvetOuter)"
        />
      ))}
      <circle cx="0" cy="0" r="5" fill="url(#velvetCore)" />
      <circle cx="0" cy="0" r="2.2" fill="#F3E5C3" />
    </g>

    {/* Champagne gold dewdrops & berry accents */}
    <circle cx="176" cy="96" r="2.8" fill="#EBD7A7" stroke="#B58D44" strokeWidth="0.5" />
    <circle cx="188" cy="84" r="1.9" fill="#D4B26F" />
    <circle cx="38" cy="176" r="2.5" fill="#EBD7A7" stroke="#B58D44" strokeWidth="0.5" />
    <circle cx="116" cy="40" r="2.2" fill="#F5C0D6" />
    <circle cx="222" cy="56" r="1.6" fill="#D4B26F" />
  </svg>
);

export const MandalaHalo: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 400 400"
    fill="none"
    className={`pointer-events-none select-none ${className}`}
    aria-hidden="true"
  >
    <g opacity="0.32" stroke="#C9A45C" strokeWidth="0.9">
      <circle cx="200" cy="200" r="188" strokeDasharray="3 6" />
      <circle cx="200" cy="200" r="168" />
      <circle cx="200" cy="200" r="126" strokeDasharray="2 4" />
      <circle cx="200" cy="200" r="92" />
      {Array.from({ length: 16 }).map((_, i) => {
        const angle = (i * 360) / 16;
        return (
          <g key={i} transform={`rotate(${angle} 200 200)`}>
            <path
              d="M200 32C212 58 212 78 200 94C188 78 188 58 200 32Z"
              fill={i % 2 === 0 ? '#F9DCE8' : 'none'}
              fillOpacity="0.45"
            />
            <path d="M200 94C208 112 208 124 200 138C192 124 192 112 200 94Z" />
            <circle cx="200" cy="20" r="2.6" fill="#D4B26F" stroke="none" />
          </g>
        );
      })}
    </g>
  </svg>
);

export type ButterflyPalette = 'pink' | 'lavender' | 'purple' | 'peach' | 'blue';

const BUTTERFLY_PALETTES: Record<
  ButterflyPalette,
  { tip: string; mid: string; inner: string; lower: string; glow: string }
> = {
  pink: {
    tip: '#C83B74',
    mid: '#F48EB7',
    inner: '#FFF0F6',
    lower: '#FAD0E2',
    glow: 'rgba(244, 142, 183, 0.55)',
  },
  lavender: {
    tip: '#8B62D9',
    mid: '#C9B1F7',
    inner: '#F5F0FF',
    lower: '#E4D8FC',
    glow: 'rgba(185, 151, 242, 0.55)',
  },
  purple: {
    tip: '#6D36B8',
    mid: '#A774EC',
    inner: '#EFE4FF',
    lower: '#D6BEFA',
    glow: 'rgba(167, 116, 236, 0.5)',
  },
  peach: {
    tip: '#E07452',
    mid: '#FFBA99',
    inner: '#FFF3EC',
    lower: '#FFE0CF',
    glow: 'rgba(255, 173, 135, 0.55)',
  },
  blue: {
    tip: '#4A8EC9',
    mid: '#97D0F7',
    inner: '#EFF8FF',
    lower: '#D2ECFD',
    glow: 'rgba(126, 200, 245, 0.55)',
  },
};

export const ButterflyAccent: React.FC<{
  className?: string;
  size?: number;
  variant?: 'a' | 'b';
  palette?: ButterflyPalette;
  withSparkles?: boolean;
  glideClass?: string;
  flapDuration?: string;
}> = ({
  className = '',
  size = 44,
  variant = 'a',
  palette = 'pink',
  withSparkles = false,
  glideClass,
  flapDuration = '0.32s',
}) => {
  const colors = BUTTERFLY_PALETTES[palette];
  const gradId = `wingGrad-${palette}-${variant}-${size}`;
  const lowerGradId = `wingLower-${palette}-${variant}-${size}`;
  const motionCls =
    glideClass ?? (variant === 'a' ? 'butterfly-drift-a' : 'butterfly-drift-b');

  return (
    <div
      className={`pointer-events-none select-none ${motionCls} ${className}`}
      style={{ width: size, height: size * 0.82, perspective: '320px' }}
      aria-hidden="true"
    >
      {/* Subtle luminous halo behind butterfly */}
      {withSparkles && (
        <>
          <span
            className="animate-sparkle-twinkle absolute -left-2 top-0 h-1.5 w-1.5 rounded-full bg-gold-pale"
            style={{ boxShadow: `0 0 8px 2px ${colors.glow}`, animationDelay: '0.1s' }}
          />
          <span
            className="animate-sparkle-twinkle absolute -right-1 bottom-1 h-1.5 w-1.5 rounded-full bg-gold-champagne"
            style={{ boxShadow: `0 0 8px 2px rgba(212,178,111,0.75)`, animationDelay: '1.1s' }}
          />
          <span
            className="animate-sparkle-twinkle absolute left-1/2 -bottom-2 h-1 w-1 rounded-full bg-white"
            style={{ boxShadow: `0 0 6px 2px ${colors.glow}`, animationDelay: '1.8s' }}
          />
        </>
      )}

      <svg
        viewBox="0 0 80 64"
        fill="none"
        className="h-full w-full"
        style={{ filter: `drop-shadow(0 4px 10px ${colors.glow})` }}
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={colors.inner} />
            <stop offset="48%" stopColor={colors.mid} />
            <stop offset="100%" stopColor={colors.tip} />
          </linearGradient>
          <linearGradient id={lowerGradId} x1="0" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stopColor={colors.inner} />
            <stop offset="55%" stopColor={colors.lower} />
            <stop offset="100%" stopColor={colors.mid} />
          </linearGradient>
        </defs>
        <g className="wing-l" style={{ animationDuration: flapDuration }}>
          <path
            d="M39 30C27 6 3 5 6 24C8 39 24 39 39 32Z"
            fill={`url(#${gradId})`}
            fillOpacity="0.93"
            stroke="#D4B26F"
            strokeWidth="1.05"
          />
          <path
            d="M39 34C25 36 13 48 21 57C30 63 38 50 39 35Z"
            fill={`url(#${lowerGradId})`}
            fillOpacity="0.92"
            stroke="#D4B26F"
            strokeWidth="0.95"
          />
          <path d="M36 28C26 22 18 19 12 18" stroke="#EED9A5" strokeWidth="0.6" strokeOpacity="0.85" />
          <path d="M36 30C26 28 19 29 13 31" stroke="#EED9A5" strokeWidth="0.55" strokeOpacity="0.75" />
          <circle cx="19" cy="19" r="2.1" fill="#FFFDFB" fillOpacity="0.9" />
          <circle cx="24" cy="48" r="1.5" fill="#F7E6B7" fillOpacity="0.9" />
        </g>
        <g className="wing-r" style={{ animationDuration: flapDuration }}>
          <path
            d="M41 30C53 6 77 5 74 24C72 39 56 39 41 32Z"
            fill={`url(#${gradId})`}
            fillOpacity="0.93"
            stroke="#D4B26F"
            strokeWidth="1.05"
          />
          <path
            d="M41 34C55 36 67 48 59 57C50 63 42 50 41 35Z"
            fill={`url(#${lowerGradId})`}
            fillOpacity="0.92"
            stroke="#D4B26F"
            strokeWidth="0.95"
          />
          <path d="M44 28C54 22 62 19 68 18" stroke="#EED9A5" strokeWidth="0.6" strokeOpacity="0.85" />
          <path d="M44 30C54 28 61 29 67 31" stroke="#EED9A5" strokeWidth="0.55" strokeOpacity="0.75" />
          <circle cx="61" cy="19" r="2.1" fill="#FFFDFB" fillOpacity="0.9" />
          <circle cx="56" cy="48" r="1.5" fill="#F7E6B7" fillOpacity="0.9" />
        </g>
        <ellipse cx="40" cy="34" rx="2.2" ry="12" fill="#8C6232" />
        <circle cx="40" cy="21" r="2.1" fill="#C9A45C" />
        <path d="M39 20Q36 13 31 12" stroke="#C9A45C" strokeWidth="1" strokeLinecap="round" />
        <path d="M41 20Q44 13 49 12" stroke="#C9A45C" strokeWidth="1" strokeLinecap="round" />
      </svg>
    </div>
  );
};
