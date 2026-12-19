import React, { useState } from 'react';
import { Music, Pause, Play, SlidersHorizontal, Volume2 } from 'lucide-react';
import { SoundMood } from '../audio/sakuraAudio';

interface MusicControlProps {
  isPlaying: boolean;
  mood: SoundMood;
  volume: number;
  onTogglePlay: () => void;
  onMoodChange: (mood: SoundMood) => void;
  onVolumeChange: (vol: number) => void;
}

export const MusicControl: React.FC<MusicControlProps> = ({
  isPlaying,
  mood,
  volume,
  onTogglePlay,
  onMoodChange,
  onVolumeChange,
}) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 'clamp(1rem, 3vw, 1.75rem)',
        right: 'clamp(1rem, 3vw, 1.75rem)',
        zIndex: 35,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        gap: '0.65rem',
      }}
    >
      {expanded && (
        <div
          className="washi-sheet"
          style={{
            padding: '1rem 1.15rem',
            width: '245px',
            boxShadow: 'var(--shadow-paper-lg)',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '0.75rem',
            }}
          >
            <span
              style={{
                fontSize: '0.68rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'var(--color-vermilion)',
              }}
            >
              Soundscape · 音色
            </span>
            <Music size={13} style={{ color: 'var(--color-ink-whisper)' }} />
          </div>

          {/* Mood selector */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.45rem', marginBottom: '0.85rem' }}>
            <button
              type="button"
              onClick={() => onMoodChange('koto')}
              style={{
                padding: '0.42rem 0.5rem',
                fontSize: '0.72rem',
                border: `1px solid ${mood === 'koto' ? 'var(--color-vermilion)' : 'var(--color-soft-beige)'}`,
                background: mood === 'koto' ? 'var(--color-vermilion-soft)' : 'transparent',
                color: 'var(--color-charcoal)',
                cursor: 'pointer',
              }}
            >
              Koto Dawn
            </button>
            <button
              type="button"
              onClick={() => onMoodChange('furin')}
              style={{
                padding: '0.42rem 0.5rem',
                fontSize: '0.72rem',
                border: `1px solid ${mood === 'furin' ? 'var(--color-vermilion)' : 'var(--color-soft-beige)'}`,
                background: mood === 'furin' ? 'var(--color-vermilion-soft)' : 'transparent',
                color: 'var(--color-charcoal)',
                cursor: 'pointer',
              }}
            >
              Evening Furin
            </button>
          </div>

          {/* Volume slider */}
          <label
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.55rem',
              fontSize: '0.72rem',
              color: 'var(--color-ink-muted)',
            }}
          >
            <Volume2 size={14} />
            <input
              type="range"
              min="0"
              max="1"
              step="0.02"
              value={volume}
              onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
              aria-label="Music volume"
              style={{
                flex: 1,
                accentColor: '#B84940',
                cursor: 'pointer',
              }}
            />
          </label>
        </div>
      )}

      {/* Main Tactile Seal Pill */}
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.35rem',
          padding: '0.35rem 0.45rem',
          background: 'rgba(250, 247, 242, 0.92)',
          backdropFilter: 'blur(8px)',
          border: '1px solid rgba(217, 203, 184, 0.9)',
          borderRadius: '999px',
          boxShadow: 'var(--shadow-paper-md)',
        }}
      >
        <button
          type="button"
          onClick={onTogglePlay}
          aria-label={isPlaying ? 'Pause wedding music' : 'Play wedding music'}
          style={{
            position: 'relative',
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            border: 'none',
            background: isPlaying ? 'var(--color-vermilion)' : 'var(--color-charcoal)',
            color: 'var(--color-rice-paper)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          {isPlaying && (
            <span
              style={{
                position: 'absolute',
                inset: 0,
                borderRadius: '50%',
                border: '1px solid var(--color-vermilion)',
                animation: 'pulseInkRing 2.2s ease-out infinite',
                pointerEvents: 'none',
              }}
            />
          )}
          {isPlaying ? <Pause size={14} /> : <Play size={14} style={{ marginLeft: '2px' }} />}
        </button>

        <span
          style={{
            fontSize: '0.7rem',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'var(--color-charcoal)',
            padding: '0 0.35rem',
          }}
        >
          {isPlaying ? (mood === 'koto' ? 'Koto Playing' : 'Furin Playing') : 'Sound Off'}
        </span>

        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-label="Music settings"
          style={{
            width: '30px',
            height: '30px',
            borderRadius: '50%',
            border: '1px solid rgba(41, 41, 41, 0.14)',
            background: 'transparent',
            color: 'var(--color-charcoal)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <SlidersHorizontal size={13} />
        </button>
      </div>
    </div>
  );
};
