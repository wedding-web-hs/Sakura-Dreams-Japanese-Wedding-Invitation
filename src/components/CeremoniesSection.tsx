import React, { useState } from 'react';
import { Clock, MapPin, ChevronDown, ChevronUp } from 'lucide-react';
import { CEREMONY_SCHEDULE } from '../data/weddingData';

export const CeremoniesSection: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>('ceremony');

  return (
    <section id="ceremonies" className="section-shell">
      <div
        className="scroll-reveal-card"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          marginBottom: 'clamp(2.75rem, 5vw, 4rem)',
        }}
      >
        <span className="section-kicker">04 · Ceremonies &amp; Timings</span>
        <h2 className="section-heading">The Order of the Day</h2>
        <p className="section-kanji-sub">婚礼次第 · 桜の午後に</p>
        <p
          style={{
            margin: 0,
            maxWidth: '580px',
            color: 'var(--color-ink-muted)',
            fontSize: '0.96rem',
          }}
        >
          Saturday, April 10, 2027 · Each ritual unfolds unhurried across the cedar verandas and
          water gardens of Sōgetsutei.
        </p>
      </div>

      {/* Shiori Folding Program Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 265px), 1fr))',
          gap: '1.5rem',
        }}
      >
        {CEREMONY_SCHEDULE.map((item, idx) => {
          const isOpen = expandedId === item.id;
          return (
            <article
              key={item.id}
              className="washi-sheet scroll-reveal-card"
              style={{
                padding: '1.85rem 1.6rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'transform 0.4s var(--ease-silk), box-shadow 0.4s var(--ease-silk)',
                borderTop: '3px solid var(--color-sakura-pink)',
              }}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '1.1rem',
                  }}
                >
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.5rem',
                      color: 'var(--color-vermilion)',
                    }}
                  >
                    <Clock size={15} />
                    {item.time}
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-kanji)',
                      fontSize: '0.82rem',
                      letterSpacing: '0.18em',
                      color: 'var(--color-ink-whisper)',
                    }}
                  >
                    {item.kanjiTitle}
                  </span>
                </div>

                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 400,
                    fontSize: '1.48rem',
                    lineHeight: 1.25,
                    margin: '0 0 0.6rem',
                    color: 'var(--color-charcoal)',
                  }}
                >
                  {item.title}
                </h3>

                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    fontSize: '0.78rem',
                    color: 'var(--color-ink-whisper)',
                    marginBottom: '0.95rem',
                  }}
                >
                  <MapPin size={13} style={{ color: 'var(--color-vermilion)' }} />
                  {item.pavilion}
                </div>

                <p style={{ margin: 0, color: 'var(--color-ink-muted)', fontSize: '0.92rem' }}>
                  {item.description}
                </p>
              </div>

              {item.attireNote && (
                <div style={{ marginTop: '1.25rem', paddingTop: '0.85rem', borderTop: '1px solid var(--color-ink-hairline)' }}>
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? null : item.id)}
                    style={{
                      width: '100%',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      background: 'transparent',
                      border: 'none',
                      padding: 0,
                      fontSize: '0.72rem',
                      letterSpacing: '0.16em',
                      textTransform: 'uppercase',
                      color: 'var(--color-vermilion)',
                      cursor: 'pointer',
                    }}
                  >
                    <span>Guest Note · 0{idx + 1}</span>
                    {isOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                  </button>
                  {isOpen && (
                    <p
                      style={{
                        margin: '0.55rem 0 0',
                        fontFamily: 'var(--font-display)',
                        fontStyle: 'italic',
                        fontSize: '0.96rem',
                        color: 'var(--color-charcoal)',
                      }}
                    >
                      {item.attireNote}
                    </p>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
};
