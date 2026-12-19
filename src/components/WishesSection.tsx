import React, { useEffect, useState } from 'react';
import { Feather, RotateCcw } from 'lucide-react';
import { INITIAL_WISHES, WEDDING_META, WeddingWish } from '../data/weddingData';
import { HankoSeal, MizuhikiKnot, SakuraBranchDivider } from './BrushArt';

interface WishesSectionProps {
  onReplayIntro: () => void;
}

const WISHES_KEY = 'sakura_dreams_wishes_v1';
const SEAL_OPTIONS = ['寿', '愛', '祝', '花'];

export const WishesSection: React.FC<WishesSectionProps> = ({ onReplayIntro }) => {
  const [wishes, setWishes] = useState<WeddingWish[]>(() => {
    try {
      const raw = localStorage.getItem(WISHES_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as WeddingWish[];
        return parsed.length > 0 ? parsed : INITIAL_WISHES;
      }
    } catch {
      // ignore
    }
    return INITIAL_WISHES;
  });

  const [author, setAuthor] = useState('');
  const [relation, setRelation] = useState('');
  const [message, setMessage] = useState('');
  const [kanjiSeal, setKanjiSeal] = useState('寿');

  useEffect(() => {
    try {
      localStorage.setItem(WISHES_KEY, JSON.stringify(wishes));
    } catch {
      // ignore
    }
  }, [wishes]);

  const handlePinWish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !message.trim()) return;
    const newWish: WeddingWish = {
      id: `w-${Date.now()}`,
      author: author.trim(),
      relation: relation.trim() || 'Dear Guest',
      kanjiSeal,
      message: message.trim(),
      timestamp: 'Tanzaku Blessing · Just Now',
    };
    setWishes((prev) => [newWish, ...prev]);
    setAuthor('');
    setRelation('');
    setMessage('');
  };

  return (
    <section id="wishes" className="section-shell" style={{ paddingBottom: 'clamp(4rem, 8vw, 6.5rem)' }}>
      {/* Couple's Final Gratitude Header */}
      <div
        className="scroll-reveal-card"
        style={{
          textAlign: 'center',
          maxWidth: '680px',
          margin: '0 auto clamp(2.75rem, 5vw, 4rem)',
        }}
      >
        <span className="section-kicker">09 · Final Wedding Wishes</span>
        <h2 className="section-heading">Leave a Wish Beneath the Blossoms</h2>
        <p className="section-kanji-sub">寿ぎの短冊 · 感謝を込めて</p>
        <p style={{ margin: 0, color: 'var(--color-ink-muted)', fontSize: '0.98rem' }}>
          Whether across the ocean or seated beside us in Kyoto, your blessing is a treasure we
          will keep long after the spring petals settle. Pen a traditional{' '}
          <em>tanzaku</em> wish slip below.
        </p>
      </div>

      {/* Wishes Grid + Tanzaku Composer */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
          gap: '2rem',
          alignItems: 'start',
          marginBottom: 'clamp(4rem, 8vw, 6rem)',
        }}
      >
        {/* Left: Write a Tanzaku Wish Slip */}
        <form
          onSubmit={handlePinWish}
          className="washi-sheet paper-stack-layer scroll-reveal-card"
          style={{
            padding: 'clamp(1.65rem, 3.5vw, 2.35rem)',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.05rem',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span
              style={{
                fontSize: '0.7rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--color-vermilion)',
              }}
            >
              Pen a Tanzaku Slip
            </span>
            <Feather size={15} style={{ color: 'var(--color-vermilion)' }} />
          </div>

          <input
            type="text"
            required
            placeholder="Your Name(s)"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            style={{
              width: '100%',
              padding: '0.75rem 0.85rem',
              background: 'rgba(245, 240, 231, 0.86)',
              border: '1px solid rgba(41, 41, 41, 0.2)',
              fontFamily: 'var(--font-ui)',
              fontSize: '0.9rem',
            }}
          />

          <input
            type="text"
            placeholder="Friend / Family / City (optional)"
            value={relation}
            onChange={(e) => setRelation(e.target.value)}
            style={{
              width: '100%',
              padding: '0.75rem 0.85rem',
              background: 'rgba(245, 240, 231, 0.86)',
              border: '1px solid rgba(41, 41, 41, 0.2)',
              fontFamily: 'var(--font-ui)',
              fontSize: '0.9rem',
            }}
          />

          <textarea
            required
            rows={4}
            placeholder="Write your blessing for Haruto & Mei…"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            style={{
              width: '100%',
              padding: '0.75rem 0.85rem',
              background: 'rgba(245, 240, 231, 0.86)',
              border: '1px solid rgba(41, 41, 41, 0.2)',
              fontFamily: 'var(--font-ui)',
              fontSize: '0.9rem',
              resize: 'vertical',
            }}
          />

          {/* Seal Kanji Picker */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}>
            <span style={{ fontSize: '0.72rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--color-ink-muted)' }}>
              Blessing Seal:
            </span>
            <div style={{ display: 'flex', gap: '0.45rem' }}>
              {SEAL_OPTIONS.map((ch) => (
                <button
                  key={ch}
                  type="button"
                  onClick={() => setKanjiSeal(ch)}
                  style={{
                    width: '32px',
                    height: '32px',
                    border: `1px solid ${kanjiSeal === ch ? 'var(--color-vermilion)' : 'var(--color-soft-beige)'}`,
                    background: kanjiSeal === ch ? 'var(--color-vermilion)' : 'transparent',
                    color: kanjiSeal === ch ? 'var(--color-rice-paper)' : 'var(--color-charcoal)',
                    fontFamily: 'var(--font-kanji)',
                    cursor: 'pointer',
                  }}
                >
                  {ch}
                </button>
              ))}
            </div>
          </div>

          <button type="submit" className="btn-sakura-primary" style={{ marginTop: '0.35rem' }}>
            Pin Wish to Blossom Wall
          </button>
        </form>

        {/* Right: Hanging Tanzaku Blessing Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
          {wishes.map((w) => (
            <article
              key={w.id}
              className="washi-sheet scroll-reveal-card ink-bloom-visible"
              style={{
                padding: '1.45rem 1.65rem',
                borderLeft: '3px solid var(--color-sakura-pink)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '0.65rem',
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.35rem',
                      color: 'var(--color-charcoal)',
                    }}
                  >
                    {w.author}
                  </div>
                  <div style={{ fontSize: '0.74rem', letterSpacing: '0.12em', color: 'var(--color-ink-whisper)' }}>
                    {w.relation} · {w.timestamp}
                  </div>
                </div>
                <HankoSeal kanji={w.kanjiSeal} size={32} shape="circle" />
              </div>
              <p
                style={{
                  margin: 0,
                  fontFamily: 'var(--font-display)',
                  fontStyle: 'italic',
                  fontSize: '1.12rem',
                  color: 'var(--color-ink-muted)',
                  lineHeight: 1.55,
                }}
              >
                “{w.message}”
              </p>
            </article>
          ))}
        </div>
      </div>

      {/* Closing Wedding Colophon */}
      <footer
        className="washi-sheet scroll-reveal-card"
        style={{
          padding: 'clamp(2.5rem, 5vw, 4rem) clamp(1.5rem, 4vw, 3rem)',
          textAlign: 'center',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
          <SakuraBranchDivider />
        </div>

        <p
          style={{
            fontFamily: 'var(--font-display)',
            fontStyle: 'italic',
            fontSize: 'clamp(1.25rem, 2.5vw, 1.65rem)',
            maxWidth: '580px',
            margin: '0 auto 1.25rem',
            color: 'var(--color-charcoal)',
          }}
        >
          “A thousand petals scatter upon the wind, yet only one love stays to shape every season
          after.”
        </p>

        <p
          style={{
            fontFamily: 'var(--font-kanji)',
            fontSize: '0.98rem',
            letterSpacing: '0.35em',
            color: 'var(--color-vermilion)',
            margin: '0 0 1.5rem',
          }}
        >
          {WEDDING_META.themeKanji} · HARUTO &amp; MEI
        </p>

        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.75rem' }}>
          <MizuhikiKnot width={150} />
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '1.25rem',
          }}
        >
          <HankoSeal kanji="桜夢" size={44} />
          <button type="button" onClick={onReplayIntro} className="btn-sakura-outline">
            <RotateCcw size={14} />
            Replay 3D Washi &amp; Origami Opening
          </button>
        </div>
      </footer>
    </section>
  );
};
