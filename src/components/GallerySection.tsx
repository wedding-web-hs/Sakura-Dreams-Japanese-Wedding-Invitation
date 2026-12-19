import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, X, Expand } from 'lucide-react';
import { GALLERY_PIECES, GalleryPiece } from '../data/weddingData';
import { SakuraArtCanvas } from './SakuraArtCanvas';
import { HankoSeal } from './BrushArt';

export const GallerySection: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const activePiece: GalleryPiece | null =
    selectedIdx !== null ? GALLERY_PIECES[selectedIdx] : null;

  const handleNext = () => {
    if (selectedIdx === null) return;
    setSelectedIdx((selectedIdx + 1) % GALLERY_PIECES.length);
  };

  const handlePrev = () => {
    if (selectedIdx === null) return;
    setSelectedIdx((selectedIdx - 1 + GALLERY_PIECES.length) % GALLERY_PIECES.length);
  };

  return (
    <section id="gallery" className="section-shell">
      <div
        className="scroll-reveal-card"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          marginBottom: 'clamp(2.5rem, 5vw, 4rem)',
        }}
      >
        <span className="section-kicker">06 · Photo &amp; Folio Gallery</span>
        <h2 className="section-heading">Keepsake Plates of Our Journey</h2>
        <p className="section-kanji-sub">想い出の画帖 · 桜の記録</p>
        <p style={{ margin: 0, maxWidth: '580px', color: 'var(--color-ink-muted)', fontSize: '0.96rem' }}>
          Five handcrafted sumi-e &amp; sakura keepsake plates marking the seasons that led us
          here. Select any plate to view closer.
        </p>
      </div>

      {/* Asymmetric Deckle Paper Gallery Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
          gap: '1.75rem',
          alignItems: 'start',
        }}
      >
        {GALLERY_PIECES.map((piece, idx) => (
          <figure
            key={piece.id}
            className="washi-sheet paper-stack-layer scroll-reveal-card"
            style={{
              margin: 0,
              padding: '1rem',
              cursor: 'pointer',
              transform: idx % 2 === 0 ? 'translateY(0)' : 'translateY(14px)',
              transition: 'transform 0.45s var(--ease-silk)',
            }}
            onClick={() => setSelectedIdx(idx)}
          >
            <div
              style={{
                position: 'relative',
                aspectRatio: piece.aspect === 'portrait' ? '4 / 5' : '4 / 3',
                overflow: 'hidden',
                border: '1px solid rgba(217, 203, 184, 0.75)',
              }}
            >
              <SakuraArtCanvas
                artKey={piece.artKey}
                width={piece.aspect === 'portrait' ? 560 : 680}
                height={piece.aspect === 'portrait' ? 700 : 510}
              />
              <button
                type="button"
                aria-label={`Inspect ${piece.title}`}
                style={{
                  position: 'absolute',
                  bottom: '0.65rem',
                  right: '0.65rem',
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  border: '1px solid rgba(245, 240, 231, 0.7)',
                  background: 'rgba(41, 41, 41, 0.68)',
                  color: '#F5F0E7',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <Expand size={14} />
              </button>
            </div>

            <figcaption style={{ paddingTop: '0.9rem', paddingInline: '0.2rem' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                  marginBottom: '0.25rem',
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
                  {piece.datePlace}
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-kanji)',
                    fontSize: '0.88rem',
                    color: 'var(--color-ink-whisper)',
                  }}
                >
                  {piece.kanji}
                </span>
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.35rem',
                  color: 'var(--color-charcoal)',
                  marginBottom: '0.25rem',
                }}
              >
                {piece.title}
              </div>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--color-ink-muted)' }}>
                {piece.caption}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activePiece && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePiece.title}
          onClick={() => setSelectedIdx(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 50,
            background: 'rgba(41, 41, 41, 0.78)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.25rem',
          }}
        >
          <div
            className="washi-sheet"
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: '780px',
              width: '100%',
              padding: 'clamp(1rem, 3vw, 2rem)',
              position: 'relative',
            }}
          >
            <button
              type="button"
              onClick={() => setSelectedIdx(null)}
              aria-label="Close gallery plate"
              style={{
                position: 'absolute',
                top: '0.9rem',
                right: '0.9rem',
                zIndex: 5,
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                border: '1px solid var(--color-ink-hairline)',
                background: 'var(--color-rice-paper)',
                color: 'var(--color-charcoal)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <X size={16} />
            </button>

            <div
              style={{
                aspectRatio: activePiece.aspect === 'portrait' ? '4 / 5' : '4 / 3',
                maxHeight: '62vh',
                margin: '0 auto 1.2rem',
                overflow: 'hidden',
                border: '1px solid var(--color-soft-beige)',
              }}
            >
              <SakuraArtCanvas
                artKey={activePiece.artKey}
                width={activePiece.aspect === 'portrait' ? 720 : 920}
                height={activePiece.aspect === 'portrait' ? 900 : 690}
              />
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '1rem',
                flexWrap: 'wrap',
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: '0.7rem',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: 'var(--color-vermilion)',
                  }}
                >
                  {activePiece.datePlace}
                </div>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 400,
                    fontSize: '1.65rem',
                    margin: '0.15rem 0 0.25rem',
                  }}
                >
                  {activePiece.title}
                </h3>
                <p style={{ margin: 0, color: 'var(--color-ink-muted)', fontSize: '0.94rem' }}>
                  {activePiece.caption}
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <HankoSeal kanji={activePiece.kanji} size={36} />
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous plate"
                  className="btn-sakura-outline"
                  style={{ padding: '0.5rem 0.7rem' }}
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next plate"
                  className="btn-sakura-outline"
                  style={{ padding: '0.5rem 0.7rem' }}
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
