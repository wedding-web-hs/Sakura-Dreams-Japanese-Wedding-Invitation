import React from 'react';

interface HankoSealProps {
  kanji?: string;
  size?: number;
  shape?: 'square' | 'circle';
  className?: string;
  animatePress?: boolean;
}

/**
 * Authentic Vermilion (#B84940) Japanese Hanko seal stamp with subtle carved stone edge texture.
 */
export const HankoSeal: React.FC<HankoSealProps> = ({
  kanji = '桜夢',
  size = 54,
  shape = 'square',
  className = '',
  animatePress = false,
}) => {
  const uid = React.useId().replace(/:/g, '');
  const isTwoChar = kanji.length >= 2;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={`${animatePress ? 'hanko-press-anim' : ''} ${className}`}
      aria-label={`Seal ${kanji}`}
    >
      <defs>
        <filter id={`ink-grain-${uid}`} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.16" numOctaves="3" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.4" />
        </filter>
      </defs>
      <g filter={`url(#ink-grain-${uid})`}>
        {shape === 'square' ? (
          <>
            <rect
              x="4"
              y="4"
              width="56"
              height="56"
              rx="5"
              fill="#B84940"
              opacity="0.93"
            />
            <rect
              x="8.5"
              y="8.5"
              width="47"
              height="47"
              rx="2.5"
              fill="none"
              stroke="#F5F0E7"
              strokeWidth="1.7"
              opacity="0.88"
            />
          </>
        ) : (
          <>
            <circle cx="32" cy="32" r="28" fill="#B84940" opacity="0.93" />
            <circle
              cx="32"
              cy="32"
              r="23"
              fill="none"
              stroke="#F5F0E7"
              strokeWidth="1.7"
              opacity="0.88"
            />
          </>
        )}
        {isTwoChar ? (
          <text
            x="32"
            y="29"
            textAnchor="middle"
            fill="#F5F0E7"
            fontFamily="'Shippori Mincho', serif"
            fontSize="18"
            fontWeight="600"
            letterSpacing="1"
          >
            <tspan x="32" dy="0">
              {kanji[0]}
            </tspan>
            <tspan x="32" dy="20">
              {kanji[1]}
            </tspan>
          </text>
        ) : (
          <text
            x="32"
            y="41"
            textAnchor="middle"
            fill="#F5F0E7"
            fontFamily="'Shippori Mincho', serif"
            fontSize="26"
            fontWeight="600"
          >
            {kanji}
          </text>
        )}
      </g>
    </svg>
  );
};

/**
 * Traditional Japanese Awaji-musubi celebratory Mizuhiki knot uniting two strands.
 */
export const MizuhikiKnot: React.FC<{ width?: number; className?: string }> = ({
  width = 160,
  className = '',
}) => (
  <svg
    width={width}
    height={(width * 48) / 180}
    viewBox="0 0 180 48"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M6 24 C 34 24, 52 14, 66 24 C 78 33, 66 42, 60 32 C 55 23, 72 10, 90 10 C 108 10, 125 23, 120 32 C 114 42, 102 33, 114 24 C 128 14, 146 24, 174 24"
      stroke="#B84940"
      strokeWidth="2.1"
      strokeLinecap="round"
    />
    <path
      d="M6 28 C 36 28, 54 19, 68 28 C 78 35, 68 44, 64 35 C 60 27, 75 15, 90 15 C 105 15, 120 27, 116 35 C 112 44, 102 35, 112 28 C 126 19, 144 28, 174 28"
      stroke="#D9CBB8"
      strokeWidth="1.9"
      strokeLinecap="round"
    />
    <circle cx="90" cy="24" r="3.5" fill="#E8B5C1" stroke="#B84940" strokeWidth="1.2" />
  </svg>
);

/**
 * Animated SVG brushstroke cherry blossom branch divider.
 */
export const SakuraBranchDivider: React.FC<{
  flip?: boolean;
  className?: string;
  animate?: boolean;
}> = ({ flip = false, className = '', animate = true }) => {
  return (
    <svg
      viewBox="0 0 420 96"
      fill="none"
      className={className}
      style={{
        width: '100%',
        maxWidth: '420px',
        height: 'auto',
        transform: flip ? 'scaleX(-1)' : undefined,
      }}
      aria-hidden="true"
    >
      {/* Main charcoal brushstroke bough */}
      <path
        d="M12 66 C 85 60, 148 38, 224 44 C 288 49, 342 30, 396 18"
        stroke="#292929"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeDasharray="460"
        strokeDashoffset={animate ? '460' : '0'}
        className={animate ? 'svg-brush-stroke' : undefined}
        opacity="0.72"
      />
      <path
        d="M142 48 C 175 28, 204 20, 234 14"
        stroke="#292929"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeDasharray="140"
        strokeDashoffset={animate ? '140' : '0'}
        className={animate ? 'svg-brush-stroke-delay' : undefined}
        opacity="0.62"
      />
      <path
        d="M276 42 C 304 56, 330 62, 358 60"
        stroke="#292929"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeDasharray="120"
        strokeDashoffset={animate ? '120' : '0'}
        className={animate ? 'svg-brush-stroke-delay' : undefined}
        opacity="0.58"
      />

      {/* Five-petal Sakura blossoms along the branch */}
      {[
        { cx: 146, cy: 44, s: 1.05, rot: 12 },
        { cx: 234, cy: 15, s: 0.9, rot: 35 },
        { cx: 294, cy: 41, s: 1.15, rot: -18 },
        { cx: 358, cy: 60, s: 0.78, rot: 45 },
        { cx: 394, cy: 19, s: 0.88, rot: 8 },
      ].map((b, idx) => (
        <g key={idx} transform={`translate(${b.cx} ${b.cy}) rotate(${b.rot}) scale(${b.s})`}>
          {[0, 72, 144, 216, 288].map((deg) => (
            <path
              key={deg}
              d="M0 0 C -5 -5, -5 -13, -1.5 -14.5 L0 -12 L1.5 -14.5 C 5 -13, 5 -5, 0 0 Z"
              fill="#E8B5C1"
              fillOpacity="0.88"
              stroke="#292929"
              strokeOpacity="0.24"
              strokeWidth="0.6"
              transform={`rotate(${deg})`}
            />
          ))}
          <circle cx="0" cy="0" r="1.9" fill="#B84940" opacity="0.75" />
        </g>
      ))}
    </svg>
  );
};
