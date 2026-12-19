import React, { useState } from 'react';
import { Bus, ExternalLink, MapPin, Train } from 'lucide-react';
import { WEDDING_META } from '../data/weddingData';
import { HankoSeal } from './BrushArt';

interface MapLandmark {
  id: string;
  label: string;
  kanji: string;
  note: string;
  cx: number;
  cy: number;
}

const LANDMARKS: MapLandmark[] = [
  {
    id: 'pavilion',
    label: 'Sōgetsutei Gardens (Venue)',
    kanji: '草月亭',
    note: 'Wedding ceremony & kaiseki reception · Moss Gate opens at 14:00 JST.',
    cx: 335,
    cy: 115,
  },
  {
    id: 'gion',
    label: 'Gion-Shijō Station (Keihan)',
    kanji: '祇園四条',
    note: '11-minute lantern stroll east past Hanamikoji & Yasaka lantern lane.',
    cx: 215,
    cy: 105,
  },
  {
    id: 'gojo',
    label: 'Kiyomizu-Gojō Station',
    kanji: '清水五条',
    note: '12-minute taxi or gentle uphill walk beside Shirakawa canal.',
    cx: 205,
    cy: 210,
  },
  {
    id: 'kyoto-station',
    label: 'Kyoto Station (Wedding Shuttle)',
    kanji: '京都駅八条口',
    note: 'Private wedding charter departs Hachijō East Exit at 13:20 sharp.',
    cx: 82,
    cy: 270,
  },
];

export const VenueMapSection: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('pavilion');
  const activeLandmark = LANDMARKS.find((l) => l.id === activeId) ?? LANDMARKS[0];

  return (
    <section id="venue" className="section-shell">
      <div
        className="scroll-reveal-card"
        style={{
          textAlign: 'center',
          maxWidth: '640px',
          margin: '0 auto clamp(2.5rem, 5vw, 3.75rem)',
        }}
      >
        <span className="section-kicker">07 · Venue &amp; Directions</span>
        <h2 className="section-heading">Finding Sōgetsutei in Higashiyama</h2>
        <p className="section-kanji-sub">{WEDDING_META.venue.kanjiName}</p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 310px), 1fr))',
          gap: '2rem',
          alignItems: 'stretch',
        }}
      >
        {/* Left: Interactive Washi Ink-Wash Wedding Map */}
        <div className="washi-sheet paper-stack-layer scroll-reveal-card" style={{ padding: '1.35rem' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '0.75rem',
            }}
          >
            <span
              style={{
                fontSize: '0.7rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'var(--color-vermilion)',
              }}
            >
              Hand-Drawn Wedding Arrival Map
            </span>
            <span style={{ fontSize: '0.75rem', color: 'var(--color-ink-whisper)' }}>
              Tap pins for transit notes
            </span>
          </div>

          <svg
            viewBox="0 0 440 310"
            style={{
              width: '100%',
              height: 'auto',
              background: '#EFE8DA',
              border: '1px solid rgba(217, 203, 184, 0.9)',
              display: 'block',
            }}
            role="img"
            aria-label="Illustrated arrival map to Sogetsutei Gardens in Higashiyama Kyoto"
          >
            {/* Subtle Sumi-e Hills along Higashiyama East */}
            <path
              d="M310 0 Q 370 75 350 160 T 405 310 L 440 310 L 440 0 Z"
              fill="#D9CBB8"
              opacity="0.48"
            />
            <path
              d="M355 25 Q 395 95 385 180 T 425 310 L 440 310 L 440 0 Z"
              fill="#292929"
              opacity="0.08"
            />

            {/* Kamo River Ink Brush Flow */}
            <path
              d="M175 0 C 185 85, 162 175, 152 310"
              fill="none"
              stroke="#D9CBB8"
              strokeWidth="24"
              opacity="0.7"
            />
            <path
              d="M175 0 C 185 85, 162 175, 152 310"
              fill="none"
              stroke="#292929"
              strokeOpacity="0.22"
              strokeWidth="1.5"
              strokeDasharray="6 4"
            />
            <text
              x="148"
              y="165"
              transform="rotate(-84 148 165)"
              fill="#292929"
              opacity="0.48"
              fontSize="9"
              letterSpacing="4"
              fontFamily="'Shippori Mincho', serif"
            >
              KAMO RIVER · 鴨川
            </text>

            {/* Connecting Wedding Shuttle & Walking Paths */}
            <path
              d="M82 270 Q 130 220 205 210 Q 285 180 335 115"
              fill="none"
              stroke="#B84940"
              strokeWidth="1.6"
              strokeDasharray="5 5"
              opacity="0.65"
            />
            <path
              d="M215 105 Q 275 112 335 115"
              fill="none"
              stroke="#292929"
              strokeWidth="1.4"
              strokeDasharray="3 4"
              opacity="0.5"
            />

            {/* Sakura Garden Aura around Pavilion */}
            <circle cx="335" cy="115" r="34" fill="#E8B5C1" opacity="0.35" />
            <circle cx="335" cy="115" r="20" fill="#E8B5C1" opacity="0.5" />

            {/* Interactive Pins */}
            {LANDMARKS.map((lm) => {
              const isSelected = lm.id === activeId;
              const isVenue = lm.id === 'pavilion';
              return (
                <g
                  key={lm.id}
                  onClick={() => setActiveId(lm.id)}
                  style={{ cursor: 'pointer' }}
                >
                  {isSelected && (
                    <circle
                      cx={lm.cx}
                      cy={lm.cy}
                      r={isVenue ? 16 : 13}
                      fill="none"
                      stroke="#B84940"
                      strokeWidth="1.5"
                      opacity="0.8"
                    />
                  )}
                  <circle
                    cx={lm.cx}
                    cy={lm.cy}
                    r={isVenue ? 8.5 : 6.5}
                    fill={isVenue || isSelected ? '#B84940' : '#292929'}
                    stroke="#F5F0E7"
                    strokeWidth="2"
                  />
                  <text
                    x={lm.cx + (lm.cx > 300 ? -12 : 12)}
                    y={lm.cy + (lm.cy > 250 ? -10 : 4)}
                    textAnchor={lm.cx > 300 ? 'end' : 'start'}
                    fill="#292929"
                    fontSize={isVenue ? '11' : '10'}
                    fontWeight={isSelected ? '600' : '400'}
                    fontFamily="'Plus Jakarta Sans', sans-serif"
                  >
                    {lm.label.split(' (')[0]}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Active Landmark Readout */}
          <div
            style={{
              marginTop: '1rem',
              padding: '0.9rem 1rem',
              background: 'rgba(245, 240, 231, 0.8)',
              border: '1px solid var(--color-ink-hairline)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
            }}
          >
            <div>
              <div
                style={{
                  fontSize: '0.7rem',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: 'var(--color-vermilion)',
                }}
              >
                {activeLandmark.kanji}
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.25rem',
                  color: 'var(--color-charcoal)',
                }}
              >
                {activeLandmark.label}
              </div>
              <p style={{ margin: '0.2rem 0 0', fontSize: '0.86rem', color: 'var(--color-ink-muted)' }}>
                {activeLandmark.note}
              </p>
            </div>
            <HankoSeal kanji="道" size={34} />
          </div>
        </div>

        {/* Right: Guest Arrival & Venue Card */}
        <div
          className="washi-sheet scroll-reveal-card"
          style={{
            padding: 'clamp(1.75rem, 4vw, 2.75rem)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '1.5rem',
          }}
        >
          <div>
            <span
              style={{
                fontSize: '0.7rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--color-vermilion)',
                display: 'block',
                marginBottom: '0.5rem',
              }}
            >
              Celebration Address
            </span>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 400,
                fontSize: '2rem',
                margin: '0 0 0.4rem',
              }}
            >
              {WEDDING_META.venue.name}
            </h3>
            <p style={{ margin: 0, color: 'var(--color-ink-muted)', fontSize: '0.96rem' }}>
              {WEDDING_META.venue.addressLine1}
              <br />
              {WEDDING_META.venue.addressLine2}
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
            <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'flex-start' }}>
              <Bus size={18} style={{ color: 'var(--color-vermilion)', marginTop: '3px', flexShrink: 0 }} />
              <div>
                <div style={{ fontWeight: 500, fontSize: '0.92rem' }}>
                  Guest Charter Shuttle from Kyoto Station
                </div>
                <p style={{ margin: '0.15rem 0 0', fontSize: '0.87rem', color: 'var(--color-ink-muted)' }}>
                  Our private shuttle greets out-of-town guests at Hachijō East Exit at 13:20 and
                  returns after the lantern release at 21:15.
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'flex-start' }}>
              <Train size={18} style={{ color: 'var(--color-vermilion)', marginTop: '3px', flexShrink: 0 }} />
              <div>
                <div style={{ fontWeight: 500, fontSize: '0.92rem' }}>
                  By Rail &amp; Garden Footpath
                </div>
                <p style={{ margin: '0.15rem 0 0', fontSize: '0.87rem', color: 'var(--color-ink-muted)' }}>
                  11 minutes on foot from Gion-Shijō Station (Exit 6) or a 6-minute taxi from
                  Kiyomizu-Gojō. Ask your driver for “Higashiyama Sōgetsutei”.
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'flex-start' }}>
              <MapPin size={18} style={{ color: 'var(--color-vermilion)', marginTop: '3px', flexShrink: 0 }} />
              <div>
                <div style={{ fontWeight: 500, fontSize: '0.92rem' }}>
                  Accessibility &amp; Slippers
                </div>
                <p style={{ margin: '0.15rem 0 0', fontSize: '0.87rem', color: 'var(--color-ink-muted)' }}>
                  Step-free cedar ramps serve both ceremony garden and banquet hall; silk-lined
                  indoor slippers are provided inside the pavilion.
                </p>
              </div>
            </div>
          </div>

          <div>
            <a
              href="https://maps.google.com/?q=Higashiyama-ku+Kyoto+Japan"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sakura-outline"
              style={{ textDecoration: 'none' }}
            >
              Open Directions in Google Maps
              <ExternalLink size={14} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
