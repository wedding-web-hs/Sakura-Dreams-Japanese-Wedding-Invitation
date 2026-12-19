import React from 'react';
import { Volume2, VolumeX, ArrowDown } from 'lucide-react';
import { IntroStagePhase } from '../three/SakuraStage';
import { HankoSeal } from './BrushArt';

interface IntroOverlayProps {
  visible: boolean;
  phase: IntroStagePhase;
  introComplete: boolean;
  onEnterWithSound: () => void;
  onEnterSilently: () => void;
  onSkip: () => void;
}

const PHASE_POETRY: Record<IntroStagePhase, string> = {
  washi: 'Hand-pressed Echizen washi breathes in spring light…',
  petal: 'A single blossom drifts across the garden stillness…',
  landscape: 'Sumi-e mountains and sakura ink awaken on paper…',
  unfold: 'The folded invitation opens its leaves…',
  calligraphy: 'Sakura Dreams — A Thousand Petals, One Love',
  complete: 'Sakura Dreams — A Thousand Petals, One Love',
};

export const IntroOverlay: React.FC<IntroOverlayProps> = ({
  visible,
  phase,
  introComplete,
  onEnterWithSound,
  onEnterSilently,
  onSkip,
}) => {
  if (!visible) return null;

  const showCalligraphy = phase === 'calligraphy' || phase === 'complete' || introComplete;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 30,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 'clamp(1.25rem, 4vw, 2.5rem)',
        pointerEvents: 'auto',
      }}
      role="dialog"
      aria-label="3D Wedding Invitation Opening"
    >
      {/* Top Bar: Subtle Header & Skip */}
      <div
        style={{
          width: '100%',
          maxWidth: '1140px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-kanji)',
            fontSize: '0.82rem',
            letterSpacing: '0.28em',
            color: 'var(--color-ink-whisper)',
          }}
        >
          桜夢 · 二〇二七年 四月十日
        </span>

        {!introComplete && (
          <button
            type="button"
            onClick={onSkip}
            style={{
              background: 'rgba(245, 240, 231, 0.72)',
              border: '1px solid rgba(41, 41, 41, 0.2)',
              color: 'var(--color-charcoal)',
              padding: '0.45rem 1rem',
              fontSize: '0.72rem',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              backdropFilter: 'blur(4px)',
            }}
          >
            Skip Opening
          </button>
        )}
      </div>

      {/* Center Calligraphy Reveal (Synchronized with 3D Unfold) */}
      <div
        style={{
          textAlign: 'center',
          maxWidth: '680px',
          padding: '1.5rem 2rem',
          opacity: showCalligraphy ? 1 : 0,
          transform: showCalligraphy ? 'translateY(0)' : 'translateY(16px)',
          transition: 'opacity 1.15s cubic-bezier(0.22, 1, 0.36, 1), transform 1.15s cubic-bezier(0.22, 1, 0.36, 1)',
          pointerEvents: showCalligraphy ? 'auto' : 'none',
        }}
      >
        {/* Animated SVG Brushstroke Flourish */}
        <svg
          viewBox="0 0 380 86"
          fill="none"
          style={{ width: '100%', maxWidth: '340px', margin: '0 auto 0.5rem', display: 'block' }}
          aria-hidden="true"
        >
          <path
            d="M22 52 C 74 28, 126 62, 190 36 C 242 15, 304 42, 358 26"
            stroke="#292929"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeDasharray="410"
            strokeDashoffset={showCalligraphy ? '0' : '410'}
            style={{ transition: 'stroke-dashoffset 1.8s cubic-bezier(0.22, 1, 0.36, 1)' }}
          />
          <path
            d="M84 62 C 144 46, 226 52, 296 38"
            stroke="#B84940"
            strokeOpacity="0.65"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeDasharray="240"
            strokeDashoffset={showCalligraphy ? '0' : '240'}
            style={{ transition: 'stroke-dashoffset 2.1s cubic-bezier(0.22, 1, 0.36, 1) 0.25s' }}
          />
          {/* Tiny painted sakura petals along brush line */}
          {[
            { x: 112, y: 42 },
            { x: 192, y: 36 },
            { x: 278, y: 30 },
          ].map((pt, idx) => (
            <circle
              key={idx}
              cx={pt.x}
              cy={pt.y}
              r="4.2"
              fill="#E8B5C1"
              opacity={showCalligraphy ? 0.9 : 0}
              style={{ transition: `opacity 0.6s ease ${0.8 + idx * 0.25}s` }}
            />
          ))}
        </svg>

        <p
          style={{
            fontFamily: 'var(--font-kanji)',
            fontSize: 'clamp(1rem, 2.2vw, 1.3rem)',
            letterSpacing: '0.45em',
            color: 'var(--color-vermilion)',
            margin: '0 0 0.75rem',
          }}
        >
          高橋 悠人 &amp; 藤本 芽依
        </p>

        {/* Animated Brushstroke Couple Names */}
        <h1
          className={showCalligraphy ? 'ink-bloom-visible' : ''}
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 400,
            fontSize: 'clamp(3rem, 8.5vw, 5.5rem)',
            lineHeight: 1.02,
            letterSpacing: '0.03em',
            color: 'var(--color-charcoal)',
            margin: '0 0 0.65rem',
          }}
        >
          Haruto <span style={{ fontStyle: 'italic', color: 'var(--color-vermilion)' }}>&amp;</span> Mei
        </h1>

        <p
          style={{
            fontFamily: 'var(--font-display)',
            fontStyle: 'italic',
            fontSize: 'clamp(1.1rem, 2.3vw, 1.45rem)',
            color: 'var(--color-ink-muted)',
            margin: '0 0 1.4rem',
          }}
        >
          Sakura Dreams — A Thousand Petals, One Love
        </p>

        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.75rem' }}>
          <HankoSeal kanji="桜夢" size={50} animatePress={showCalligraphy} />
        </div>

        {/* Invitation Entry Buttons */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.85rem',
            justifyContent: 'center',
            opacity: introComplete ? 1 : 0,
            transform: introComplete ? 'translateY(0)' : 'translateY(10px)',
            transition: 'opacity 0.75s ease 0.15s, transform 0.75s ease 0.15s',
            pointerEvents: introComplete ? 'auto' : 'none',
          }}
        >
          <button type="button" onClick={onEnterWithSound} className="btn-sakura-primary">
            <Volume2 size={15} />
            Open Invitation with Sound
          </button>
          <button type="button" onClick={onEnterSilently} className="btn-sakura-outline">
            <VolumeX size={15} />
            Enter Silently
          </button>
        </div>
      </div>

      {/* Bottom Whisper Caption */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.45rem',
        }}
      >
        <p
          style={{
            fontFamily: 'var(--font-display)',
            fontStyle: 'italic',
            fontSize: '0.98rem',
            color: 'var(--color-ink-muted)',
            margin: 0,
            textAlign: 'center',
          }}
        >
          {PHASE_POETRY[phase]}
        </p>
        {introComplete && (
          <ArrowDown
            size={16}
            style={{
              color: 'var(--color-vermilion)',
              animation: 'gentleFloatPetal 2.4s ease-in-out infinite',
            }}
          />
        )}
      </div>
    </div>
  );
};
