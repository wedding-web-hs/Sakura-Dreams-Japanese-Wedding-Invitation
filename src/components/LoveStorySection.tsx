import React from 'react';
import { LOVE_STORY_CHAPTERS } from '../data/weddingData';
import { HankoSeal, SakuraBranchDivider } from './BrushArt';

export const LoveStorySection: React.FC = () => {
  return (
    <section id="story" className="section-shell">
      <div
        className="scroll-reveal-card"
        style={{
          textAlign: 'center',
          maxWidth: '640px',
          margin: '0 auto clamp(3rem, 6vw, 4.5rem)',
        }}
      >
        <span className="section-kicker">03 · Love Story</span>
        <h2 className="section-heading">A Thousand Petals, One Love</h2>
        <p className="section-kanji-sub">出会いの記憶 · 四季を紡ぐ</p>
        <p style={{ margin: 0, color: 'var(--color-ink-muted)', fontSize: '0.98rem' }}>
          Four turning seasons folded into paper—from a spring shower in Kyoto to the morning our
          families gather beneath the cherry trees.
        </p>
      </div>

      {/* Scroll-controlled layered paper sheets */}
      <div
        style={{
          position: 'relative',
          maxWidth: '940px',
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          gap: 'clamp(1.75rem, 4vw, 2.75rem)',
        }}
      >
        {/* Subtle vertical ink thread connecting sheets */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: '50%',
            top: '1.5rem',
            bottom: '1.5rem',
            width: '1px',
            background:
              'linear-gradient(to bottom, transparent, rgba(184, 73, 64, 0.35) 12%, rgba(41, 41, 41, 0.18) 88%, transparent)',
            transform: 'translateX(-50%)',
            zIndex: 0,
          }}
        />

        {LOVE_STORY_CHAPTERS.map((chapter, idx) => {
          const isEven = idx % 2 === 1;
          return (
            <div
              key={chapter.id}
              className="story-paper-layer"
              style={{
                position: 'relative',
                zIndex: 1,
                display: 'flex',
                justifyContent: isEven ? 'flex-end' : 'flex-start',
              }}
            >
              <article
                className="washi-sheet paper-stack-layer"
                style={{
                  width: '100%',
                  maxWidth: '640px',
                  padding: 'clamp(1.75rem, 3.5vw, 2.6rem)',
                  transform: `rotate(${isEven ? '0.45deg' : '-0.45deg'})`,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '1rem',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                    <HankoSeal kanji={chapter.kanji} size={38} />
                    <div>
                      <div
                        style={{
                          fontSize: '0.7rem',
                          letterSpacing: '0.2em',
                          textTransform: 'uppercase',
                          color: 'var(--color-vermilion)',
                        }}
                      >
                        {chapter.season} · {chapter.year}
                      </div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--color-ink-whisper)' }}>
                        {chapter.location}
                      </div>
                    </div>
                  </div>
                  <span
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '2.1rem',
                      color: 'var(--color-soft-beige)',
                      lineHeight: 1,
                    }}
                  >
                    0{idx + 1}
                  </span>
                </div>

                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 400,
                    fontSize: 'clamp(1.45rem, 2.6vw, 1.9rem)',
                    margin: '0 0 0.65rem',
                    color: 'var(--color-charcoal)',
                  }}
                >
                  {chapter.title}
                </h3>

                <p
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontStyle: 'italic',
                    fontSize: '1.12rem',
                    color: 'var(--color-charcoal)',
                    margin: '0 0 0.65rem',
                  }}
                >
                  “{chapter.summary}”
                </p>

                <p style={{ margin: 0, color: 'var(--color-ink-muted)', fontSize: '0.94rem' }}>
                  {chapter.detail}
                </p>
              </article>
            </div>
          );
        })}
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '3.5rem' }}>
        <SakuraBranchDivider flip />
      </div>
    </section>
  );
};
