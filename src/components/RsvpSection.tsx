import React, { useEffect, useState } from 'react';
import { Check, Edit3, Send } from 'lucide-react';
import { WEDDING_META } from '../data/weddingData';
import { HankoSeal } from './BrushArt';
import { PerspectiveCard } from './PerspectiveCard';

interface RsvpRecord {
  guestName: string;
  email: string;
  attending: 'yes' | 'no';
  guestCount: number;
  ceremonyAndBanquet: boolean;
  shuttleNeeded: boolean;
  dietary: string;
  note: string;
  submittedAt: string;
}

const STORAGE_KEY = 'sakura_dreams_rsvp_v1';

export const RsvpSection: React.FC = () => {
  const [savedRsvp, setSavedRsvp] = useState<RsvpRecord | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as RsvpRecord) : null;
    } catch {
      return null;
    }
  });

  const [guestName, setGuestName] = useState(savedRsvp?.guestName ?? '');
  const [email, setEmail] = useState(savedRsvp?.email ?? '');
  const [attending, setAttending] = useState<'yes' | 'no'>(savedRsvp?.attending ?? 'yes');
  const [guestCount, setGuestCount] = useState<number>(savedRsvp?.guestCount ?? 1);
  const [ceremonyAndBanquet, setCeremonyAndBanquet] = useState<boolean>(
    savedRsvp?.ceremonyAndBanquet ?? true
  );
  const [shuttleNeeded, setShuttleNeeded] = useState<boolean>(savedRsvp?.shuttleNeeded ?? false);
  const [dietary, setDietary] = useState(savedRsvp?.dietary ?? 'Classic Kyoto Kaiseki');
  const [note, setNote] = useState(savedRsvp?.note ?? '');
  const [isEditing, setIsEditing] = useState<boolean>(!savedRsvp);
  const [justSealed, setJustSealed] = useState(false);

  useEffect(() => {
    if (savedRsvp) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(savedRsvp));
      } catch {
        // Ignore storage quota issues
      }
    }
  }, [savedRsvp]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) return;
    const record: RsvpRecord = {
      guestName: guestName.trim(),
      email: email.trim(),
      attending,
      guestCount: attending === 'yes' ? guestCount : 0,
      ceremonyAndBanquet,
      shuttleNeeded,
      dietary,
      note: note.trim(),
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };
    setSavedRsvp(record);
    setIsEditing(false);
    setJustSealed(true);
  };

  const fieldStyle: React.CSSProperties = {
    width: '100%',
    padding: '0.78rem 0.9rem',
    background: 'rgba(245, 240, 231, 0.85)',
    border: '1px solid rgba(41, 41, 41, 0.2)',
    color: 'var(--color-charcoal)',
    fontFamily: 'var(--font-ui)',
    fontSize: '0.92rem',
    outline: 'none',
  };

  const labelStyle: React.CSSProperties = {
    display: 'block',
    fontSize: '0.7rem',
    letterSpacing: '0.18em',
    textTransform: 'uppercase',
    color: 'var(--color-ink-muted)',
    marginBottom: '0.45rem',
  };

  return (
    <section id="rsvp" className="section-shell">
      <div
        className="scroll-reveal-card"
        style={{
          textAlign: 'center',
          maxWidth: '620px',
          margin: '0 auto clamp(2.5rem, 5vw, 3.75rem)',
        }}
      >
        <span className="section-kicker">08 · Reply Card (Go-Henji)</span>
        <h2 className="section-heading">Kindly Confirm Your Presence</h2>
        <p className="section-kanji-sub">ご返事 · 二〇二七年二月二十日迄</p>
        <p style={{ margin: 0, color: 'var(--color-ink-muted)', fontSize: '0.96rem' }}>
          {WEDDING_META.venue.rsvpDeadline}. Every seat at the cedar tables and lantern pool is
          prepared with care.
        </p>
      </div>

      <div className="scroll-reveal-card" style={{ maxWidth: '720px', margin: '0 auto' }}>
        <PerspectiveCard intensity={4}>
          <div
            className="washi-sheet paper-stack-layer"
            style={{ padding: 'clamp(1.75rem, 5vw, 3.5rem)' }}
          >
            {!isEditing && savedRsvp ? (
              <div style={{ textAlign: 'center', padding: '1rem 0' }}>
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.25rem' }}>
                  <HankoSeal
                    kanji={savedRsvp.attending === 'yes' ? '寿承' : '拝謝'}
                    size={64}
                    animatePress={justSealed}
                  />
                </div>
                <span
                  style={{
                    fontSize: '0.72rem',
                    letterSpacing: '0.22em',
                    textTransform: 'uppercase',
                    color: 'var(--color-vermilion)',
                  }}
                >
                  Reply Sealed · {savedRsvp.submittedAt}
                </span>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 400,
                    fontSize: '2.1rem',
                    margin: '0.5rem 0 0.75rem',
                  }}
                >
                  {savedRsvp.attending === 'yes'
                    ? `We look forward to welcoming you, ${savedRsvp.guestName}.`
                    : `Thank you warmly for letting us know, ${savedRsvp.guestName}.`}
                </h3>
                <p
                  style={{
                    maxWidth: '480px',
                    margin: '0 auto 1.75rem',
                    color: 'var(--color-ink-muted)',
                    fontSize: '0.95rem',
                  }}
                >
                  {savedRsvp.attending === 'yes'
                    ? `Reserved for ${savedRsvp.guestCount} ${
                        savedRsvp.guestCount === 1 ? 'guest' : 'guests'
                      } · ${savedRsvp.dietary}${
                        savedRsvp.shuttleNeeded ? ' · Kyoto Station Shuttle Reserved' : ''
                      }.`
                    : 'Your gentle wishes remain folded in our hearts as we celebrate in Kyoto.'}
                </p>

                {savedRsvp.note && (
                  <blockquote
                    style={{
                      margin: '0 auto 1.85rem',
                      maxWidth: '480px',
                      padding: '1rem 1.25rem',
                      background: 'rgba(245, 240, 231, 0.75)',
                      borderLeft: '2px solid var(--color-vermilion)',
                      fontFamily: 'var(--font-display)',
                      fontStyle: 'italic',
                      fontSize: '1.08rem',
                      color: 'var(--color-charcoal)',
                    }}
                  >
                    “{savedRsvp.note}”
                  </blockquote>
                )}

                <button
                  type="button"
                  onClick={() => setIsEditing(true)}
                  className="btn-sakura-outline"
                >
                  <Edit3 size={14} />
                  Update Reply Details
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.35rem' }}>
                {/* Attendance Choice */}
                <div>
                  <span style={labelStyle}>Will you celebrate with us in Kyoto?</span>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem' }}>
                    <button
                      type="button"
                      onClick={() => setAttending('yes')}
                      style={{
                        padding: '0.9rem 1rem',
                        border: `1.5px solid ${
                          attending === 'yes' ? 'var(--color-vermilion)' : 'var(--color-soft-beige)'
                        }`,
                        background:
                          attending === 'yes'
                            ? 'var(--color-vermilion-soft)'
                            : 'rgba(245, 240, 231, 0.65)',
                        color: 'var(--color-charcoal)',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.5rem',
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.15rem',
                      }}
                    >
                      {attending === 'yes' && <Check size={15} style={{ color: 'var(--color-vermilion)' }} />}
                      Joyfully Accepts
                    </button>
                    <button
                      type="button"
                      onClick={() => setAttending('no')}
                      style={{
                        padding: '0.9rem 1rem',
                        border: `1.5px solid ${
                          attending === 'no' ? 'var(--color-charcoal)' : 'var(--color-soft-beige)'
                        }`,
                        background:
                          attending === 'no'
                            ? 'rgba(41, 41, 41, 0.08)'
                            : 'rgba(245, 240, 231, 0.65)',
                        color: 'var(--color-charcoal)',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.5rem',
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.15rem',
                      }}
                    >
                      {attending === 'no' && <Check size={15} />}
                      Regretfully Declines
                    </button>
                  </div>
                </div>

                {/* Name & Email */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: '1rem' }}>
                  <div>
                    <label htmlFor="rsvp-name" style={labelStyle}>
                      Full Name(s) *
                    </label>
                    <input
                      id="rsvp-name"
                      type="text"
                      required
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="e.g., Naomi & Kenji Mori"
                      style={fieldStyle}
                    />
                  </div>
                  <div>
                    <label htmlFor="rsvp-email" style={labelStyle}>
                      Email for Itinerary Updates
                    </label>
                    <input
                      id="rsvp-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="guest@example.com"
                      style={fieldStyle}
                    />
                  </div>
                </div>

                {attending === 'yes' && (
                  <>
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))',
                        gap: '1rem',
                      }}
                    >
                      <div>
                        <label htmlFor="rsvp-count" style={labelStyle}>
                          Number of Guests
                        </label>
                        <select
                          id="rsvp-count"
                          value={guestCount}
                          onChange={(e) => setGuestCount(Number(e.target.value))}
                          style={fieldStyle}
                        >
                          <option value={1}>1 Guest</option>
                          <option value={2}>2 Guests</option>
                          <option value={3}>3 Guests</option>
                          <option value={4}>4 Guests</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="rsvp-diet" style={labelStyle}>
                          Kaiseki Menu Preference
                        </label>
                        <select
                          id="rsvp-diet"
                          value={dietary}
                          onChange={(e) => setDietary(e.target.value)}
                          style={fieldStyle}
                        >
                          <option value="Classic Kyoto Kaiseki">Classic Kyoto Kaiseki</option>
                          <option value="Shojin Vegetarian">Shojin Vegetarian</option>
                          <option value="Plant-Based / Vegan">Plant-Based / Vegan</option>
                          <option value="Gluten-Free Preparation">Gluten-Free Preparation</option>
                        </select>
                      </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', fontSize: '0.9rem', cursor: 'pointer' }}>
                        <input
                          type="checkbox"
                          checked={ceremonyAndBanquet}
                          onChange={(e) => setCeremonyAndBanquet(e.target.checked)}
                          style={{ accentColor: '#B84940' }}
                        />
                        Attending both Garden Vows (15:00) &amp; Candlelit Kaiseki Banquet (18:00)
                      </label>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', fontSize: '0.9rem', cursor: 'pointer' }}>
                        <input
                          type="checkbox"
                          checked={shuttleNeeded}
                          onChange={(e) => setShuttleNeeded(e.target.checked)}
                          style={{ accentColor: '#B84940' }}
                        />
                        Reserve seats on the 13:20 Kyoto Station Charter Shuttle
                      </label>
                    </div>
                  </>
                )}

                <div>
                  <label htmlFor="rsvp-note" style={labelStyle}>
                    Allergies, Tea Pairing or Note to Haruto &amp; Mei
                  </label>
                  <textarea
                    id="rsvp-note"
                    rows={3}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Share any dietary allergies or a warm note for the couple…"
                    style={{ ...fieldStyle, resize: 'vertical' }}
                  />
                </div>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '1rem',
                    paddingTop: '0.5rem',
                  }}
                >
                  <span style={{ fontSize: '0.78rem', color: 'var(--color-ink-whisper)' }}>
                    Sealed with digital Hanko stamp
                  </span>
                  <button type="submit" className="btn-sakura-primary">
                    <Send size={14} />
                    Stamp &amp; Send Reply
                  </button>
                </div>
              </form>
            )}
          </div>
        </PerspectiveCard>
      </div>
    </section>
  );
};
