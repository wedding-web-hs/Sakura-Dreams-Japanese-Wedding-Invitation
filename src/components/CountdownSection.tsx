import React, { useEffect, useState } from 'react';
import { WEDDING_META } from '../data/weddingData';
import { PerspectiveCard } from './PerspectiveCard';
import { HankoSeal } from './BrushArt';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  arrived: boolean;
}

function computeTimeLeft(isoDate: string): TimeLeft {
  const target = new Date(isoDate).getTime();
  const diff = target - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, arrived: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, arrived: false };
}

export const CountdownSection: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    computeTimeLeft(WEDDING_META.date.isoTarget)
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeLeft(computeTimeLeft(WEDDING_META.date.isoTarget));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const units = [
    { label: 'Days', kanji: '日', value: timeLeft.days },
    { label: 'Hours', kanji: '時', value: timeLeft.hours },
    { label: 'Minutes', kanji: '分', value: timeLeft.minutes },
    { label: 'Seconds', kanji: '秒', value: timeLeft.seconds },
  ];

  return (
    <section id="countdown" className="section-shell">
      <div className="scroll-reveal-card" style={{ maxWidth: '860px', margin: '0 auto' }}>
        <PerspectiveCard intensity={5}>
          <div
            className="washi-sheet paper-stack-layer"
            style={{
              padding: 'clamp(2.25rem, 5vw, 3.75rem) clamp(1.25rem, 4vw, 3rem)',
              textAlign: 'center',
            }}
          >
            <span className="section-kicker">05 · Until Full Bloom</span>
            <h2 className="section-heading" style={{ marginBottom: '0.6rem' }}>
              Counting Down the Petals
            </h2>
            <p className="section-kanji-sub" style={{ marginBottom: '2.25rem' }}>
              二〇二七年 四月十日 十四時開門
            </p>

            {timeLeft.arrived ? (
              <p
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '2rem',
                  color: 'var(--color-vermilion)',
                }}
              >
                Today the cherry blossoms open for our celebration.
              </p>
            ) : (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
                  gap: '1.1rem',
                  marginBottom: '2rem',
                }}
              >
                {units.map((u) => (
                  <div
                    key={u.label}
                    style={{
                      padding: '1.35rem 0.75rem',
                      background: 'rgba(245, 240, 231, 0.72)',
                      border: '1px solid rgba(217, 203, 184, 0.8)',
                      position: 'relative',
                    }}
                  >
                    <div
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 'clamp(2.4rem, 5vw, 3.5rem)',
                        lineHeight: 1,
                        color: 'var(--color-charcoal)',
                        fontVariantNumeric: 'tabular-nums',
                      }}
                    >
                      {String(u.value).padStart(2, '0')}
                    </div>
                    <div
                      style={{
                        marginTop: '0.55rem',
                        fontSize: '0.7rem',
                        letterSpacing: '0.2em',
                        textTransform: 'uppercase',
                        color: 'var(--color-vermilion)',
                      }}
                    >
                      {u.label} ·{' '}
                      <span style={{ fontFamily: 'var(--font-kanji)' }}>{u.kanji}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1rem' }}>
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontStyle: 'italic',
                  fontSize: '1.05rem',
                  color: 'var(--color-ink-muted)',
                }}
              >
                Sakura peak bloom in Higashiyama, Kyoto
              </span>
              <HankoSeal kanji="春" size={32} shape="circle" />
            </div>
          </div>
        </PerspectiveCard>
      </div>
    </section>
  );
};
