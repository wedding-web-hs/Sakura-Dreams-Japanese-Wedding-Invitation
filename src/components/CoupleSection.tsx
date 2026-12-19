import React from 'react';
import { WEDDING_META } from '../data/weddingData';
import { HankoSeal, MizuhikiKnot, SakuraBranchDivider } from './BrushArt';
import { PerspectiveCard } from './PerspectiveCard';
import { SakuraArtCanvas } from './SakuraArtCanvas';

export const CoupleSection: React.FC = () => {
  const { partnerOne, partnerTwo } = WEDDING_META.couple;

  return (
    <section id="couple" className="section-shell" style={{ paddingTop: 'clamp(6rem, 11vw, 9rem)' }}>
      {/* Editorial Top Header */}
      <div
        className="scroll-reveal-card"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          marginBottom: 'clamp(3rem, 6vw, 4.5rem)',
        }}
      >
        <span className="section-kicker">01 · The Couple</span>
        <h2 className="section-heading" style={{ maxWidth: '680px' }}>
          Two Hands Shaped by Quiet Craft
        </h2>
        <p className="section-kanji-sub">新郎 高橋悠人 &amp; 新婦 藤本芽依</p>
        <MizuhikiKnot width={170} />
      </div>

      {/* Asymmetric Editorial Split: Couple Portrait + Partner Profiles */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
          gap: 'clamp(2rem, 5vw, 4.25rem)',
          alignItems: 'center',
        }}
      >
        {/* Left: Perspective-tilted Handcrafted Washi Couple Portrait */}
        <div className="scroll-reveal-card" style={{ position: 'relative' }}>
          <span
            className="vertical-kanji vertical-kanji-hide-sm"
            style={{
              position: 'absolute',
              left: '-2.25rem',
              top: '1.5rem',
              fontSize: '0.82rem',
              color: 'var(--color-ink-whisper)',
            }}
          >
            千の花びら・ひとつの愛
          </span>

          <PerspectiveCard intensity={6}>
            <div className="washi-sheet paper-stack-layer" style={{ padding: '1rem' }}>
              <div
                style={{
                  position: 'relative',
                  aspectRatio: '3 / 4',
                  overflow: 'hidden',
                  border: '1px solid rgba(217, 203, 184, 0.7)',
                }}
              >
                <SakuraArtCanvas artKey="couple-portrait" width={600} height={800} />
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingTop: '0.85rem',
                  paddingInline: '0.25rem',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontStyle: 'italic',
                    fontSize: '0.96rem',
                    color: 'var(--color-ink-muted)',
                  }}
                >
                  Higashiyama Morning · Kyoto
                </span>
                <HankoSeal kanji="悠芽" size={34} />
              </div>
            </div>
          </PerspectiveCard>
        </div>

        {/* Right: Groom & Bride Introductions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {/* Partner One */}
          <article className="washi-sheet scroll-reveal-card" style={{ padding: 'clamp(1.6rem, 3vw, 2.3rem)' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
                borderBottom: '1px solid var(--color-ink-hairline)',
                paddingBottom: '0.7rem',
                marginBottom: '0.95rem',
              }}
            >
              <div>
                <span
                  style={{
                    fontSize: '0.68rem',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: 'var(--color-vermilion)',
                    display: 'block',
                    marginBottom: '0.2rem',
                  }}
                >
                  The Groom · {partnerOne.hometown}
                </span>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 400,
                    fontSize: '1.9rem',
                    margin: 0,
                  }}
                >
                  {partnerOne.fullName}
                </h3>
              </div>
              <span
                style={{
                  fontFamily: 'var(--font-kanji)',
                  fontSize: '1.05rem',
                  color: 'var(--color-ink-whisper)',
                  letterSpacing: '0.16em',
                }}
              >
                {partnerOne.kanji}
              </span>
            </div>
            <p style={{ margin: '0 0 0.75rem', color: 'var(--color-ink-muted)', fontSize: '0.95rem' }}>
              {partnerOne.bio}
            </p>
            <p
              style={{
                margin: 0,
                fontFamily: 'var(--font-display)',
                fontStyle: 'italic',
                fontSize: '0.95rem',
                color: 'var(--color-ink-whisper)',
              }}
            >
              {partnerOne.parents}
            </p>
          </article>

          {/* Partner Two */}
          <article className="washi-sheet scroll-reveal-card" style={{ padding: 'clamp(1.6rem, 3vw, 2.3rem)' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
                borderBottom: '1px solid var(--color-ink-hairline)',
                paddingBottom: '0.7rem',
                marginBottom: '0.95rem',
              }}
            >
              <div>
                <span
                  style={{
                    fontSize: '0.68rem',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: 'var(--color-vermilion)',
                    display: 'block',
                    marginBottom: '0.2rem',
                  }}
                >
                  The Bride · {partnerTwo.hometown}
                </span>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 400,
                    fontSize: '1.9rem',
                    margin: 0,
                  }}
                >
                  {partnerTwo.fullName}
                </h3>
              </div>
              <span
                style={{
                  fontFamily: 'var(--font-kanji)',
                  fontSize: '1.05rem',
                  color: 'var(--color-ink-whisper)',
                  letterSpacing: '0.16em',
                }}
              >
                {partnerTwo.kanji}
              </span>
            </div>
            <p style={{ margin: '0 0 0.75rem', color: 'var(--color-ink-muted)', fontSize: '0.95rem' }}>
              {partnerTwo.bio}
            </p>
            <p
              style={{
                margin: 0,
                fontFamily: 'var(--font-display)',
                fontStyle: 'italic',
                fontSize: '0.95rem',
                color: 'var(--color-ink-whisper)',
              }}
            >
              {partnerTwo.parents}
            </p>
          </article>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '3.5rem' }}>
        <SakuraBranchDivider />
      </div>
    </section>
  );
};
