import React from 'react';
import { CalendarHeart, MapPin, Sparkles } from 'lucide-react';
import { WEDDING_META } from '../data/weddingData';
import { HankoSeal, MizuhikiKnot } from './BrushArt';
import { PerspectiveCard } from './PerspectiveCard';

export const FormalInvitationSection: React.FC = () => {
  return (
    <section id="invitation" className="section-shell">
      <div className="scroll-reveal-card" style={{ maxWidth: '820px', margin: '0 auto' }}>
        <PerspectiveCard intensity={7}>
          <div
            className="washi-sheet paper-stack-layer"
            style={{
              padding: 'clamp(2.5rem, 6vw, 4.75rem) clamp(1.5rem, 5vw, 4rem)',
              textAlign: 'center',
              position: 'relative',
            }}
          >
            {/* Subtle corner botanical watercolor washes */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                top: 0,
                right: 0,
                width: '210px',
                height: '210px',
                background:
                  'radial-gradient(circle at 82% 18%, rgba(232, 181, 193, 0.25), transparent 65%)',
                pointerEvents: 'none',
              }}
            />

            <span className="section-kicker" style={{ marginBottom: '0.85rem' }}>
              02 · Formal Invitation
            </span>

            <p
              style={{
                fontFamily: 'var(--font-kanji)',
                fontSize: '0.98rem',
                letterSpacing: '0.42em',
                color: 'var(--color-ink-whisper)',
                margin: '0 0 1.4rem',
              }}
            >
              謹啓 · 桜花爛漫の候
            </p>

            <p
              style={{
                fontFamily: 'var(--font-display)',
                fontStyle: 'italic',
                fontSize: 'clamp(1.15rem, 2.2vw, 1.38rem)',
                color: 'var(--color-ink-muted)',
                maxWidth: '560px',
                margin: '0 auto 1.75rem',
                lineHeight: 1.65,
              }}
            >
              Together with our parents,{' '}
              <span style={{ color: 'var(--color-charcoal)' }}>Kenji &amp; Yumi Takahashi</span> and{' '}
              <span style={{ color: 'var(--color-charcoal)' }}>Hiroshi &amp; Emi Fujimoto</span>, we
              warmly invite you to share in our joy as we unite our lives in marriage.
            </p>

            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 400,
                fontSize: 'clamp(2.5rem, 6vw, 4.1rem)',
                lineHeight: 1.08,
                color: 'var(--color-charcoal)',
                margin: '0 0 0.7rem',
              }}
            >
              Haruto Takahashi{' '}
              <span style={{ fontStyle: 'italic', color: 'var(--color-vermilion)' }}>&amp;</span> Mei
              Fujimoto
            </h2>

            <p
              style={{
                fontSize: '0.78rem',
                letterSpacing: '0.26em',
                textTransform: 'uppercase',
                color: 'var(--color-vermilion)',
                margin: '0 0 1.85rem',
              }}
            >
              {WEDDING_META.themeTitle} — {WEDDING_META.themeSubtitle}
            </p>

            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.85rem' }}>
              <MizuhikiKnot width={150} />
            </div>

            {/* Key Date, Time, Venue Grid */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 210px), 1fr))',
                gap: '1.25rem',
                borderTop: '1px solid var(--color-ink-hairline)',
                borderBottom: '1px solid var(--color-ink-hairline)',
                padding: '1.6rem 0',
                marginBottom: '2rem',
              }}
            >
              <div>
                <CalendarHeart
                  size={18}
                  style={{ color: 'var(--color-vermilion)', marginBottom: '0.45rem' }}
                />
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.35rem',
                    color: 'var(--color-charcoal)',
                  }}
                >
                  {WEDDING_META.date.displayDate}
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--color-ink-muted)' }}>
                  {WEDDING_META.date.seasonNote}
                </div>
              </div>

              <div>
                <MapPin
                  size={18}
                  style={{ color: 'var(--color-vermilion)', marginBottom: '0.45rem' }}
                />
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.35rem',
                    color: 'var(--color-charcoal)',
                  }}
                >
                  {WEDDING_META.venue.name}
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--color-ink-muted)' }}>
                  Higashiyama-ku, Kyoto · {WEDDING_META.venue.kanjiName}
                </div>
              </div>

              <div>
                <Sparkles
                  size={18}
                  style={{ color: 'var(--color-vermilion)', marginBottom: '0.45rem' }}
                />
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.35rem',
                    color: 'var(--color-charcoal)',
                  }}
                >
                  Attire &amp; Note
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--color-ink-muted)' }}>
                  {WEDDING_META.venue.dressCode}
                </div>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                alignItems: 'center',
                gap: '1.5rem',
              }}
            >
              <a href="#rsvp" className="btn-sakura-primary" style={{ textDecoration: 'none' }}>
                Respond to Invitation
              </a>
              <HankoSeal kanji="寿" size={46} shape="circle" />
            </div>

            <p
              style={{
                marginTop: '1.35rem',
                marginBottom: 0,
                fontSize: '0.78rem',
                letterSpacing: '0.12em',
                color: 'var(--color-ink-whisper)',
              }}
            >
              {WEDDING_META.venue.rsvpDeadline}
            </p>
          </div>
        </PerspectiveCard>
      </div>
    </section>
  );
};
