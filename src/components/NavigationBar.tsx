import React, { useState } from 'react';
import { RotateCcw, Menu, X } from 'lucide-react';

interface NavigationBarProps {
  visible: boolean;
  scrollProgress: number;
  onReplayIntro: () => void;
}

const NAV_LINKS = [
  { href: '#couple', label: 'Couple' },
  { href: '#invitation', label: 'Invitation' },
  { href: '#story', label: 'Story' },
  { href: '#ceremonies', label: 'Ceremonies' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#venue', label: 'Venue' },
  { href: '#rsvp', label: 'RSVP' },
  { href: '#wishes', label: 'Wishes' },
];

export const NavigationBar: React.FC<NavigationBarProps> = ({
  visible,
  scrollProgress,
  onReplayIntro,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  if (!visible) return null;

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 25,
        background: 'rgba(245, 240, 231, 0.86)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid rgba(217, 203, 184, 0.65)',
        transition: 'opacity 0.6s ease',
      }}
    >
      <div
        style={{
          maxWidth: '1180px',
          margin: '0 auto',
          padding: '0.78rem clamp(1rem, 3.5vw, 2.25rem)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
        }}
      >
        <a
          href="#couple"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.65rem',
            textDecoration: 'none',
            color: 'var(--color-charcoal)',
          }}
        >
          <span
            style={{
              width: '26px',
              height: '26px',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'var(--color-vermilion)',
              color: 'var(--color-rice-paper)',
              fontFamily: 'var(--font-kanji)',
              fontSize: '0.72rem',
              borderRadius: '3px',
            }}
          >
            桜
          </span>
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.22rem',
              letterSpacing: '0.04em',
            }}
          >
            Haruto &amp; Mei
          </span>
        </a>

        {/* Desktop Links */}
        <nav
          aria-label="Wedding sections"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1.35rem',
          }}
          className="desktop-nav-links"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              style={{
                textDecoration: 'none',
                fontSize: '0.72rem',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: 'var(--color-ink-muted)',
                transition: 'color 0.25s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-vermilion)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-ink-muted)')}
            >
              {item.label}
            </a>
          ))}

          <button
            type="button"
            onClick={onReplayIntro}
            title="Replay 3D Washi & Origami Opening"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.38rem 0.78rem',
              border: '1px solid rgba(184, 73, 64, 0.35)',
              background: 'transparent',
              color: 'var(--color-vermilion)',
              fontSize: '0.68rem',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              cursor: 'pointer',
            }}
          >
            <RotateCcw size={12} />
            3D Intro
          </button>
        </nav>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          className="mobile-nav-trigger"
          aria-label="Toggle navigation menu"
          onClick={() => setMobileOpen((prev) => !prev)}
          style={{
            display: 'none',
            background: 'transparent',
            border: '1px solid rgba(41, 41, 41, 0.22)',
            padding: '0.38rem',
            color: 'var(--color-charcoal)',
            cursor: 'pointer',
          }}
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div
          style={{
            padding: '1rem 1.5rem 1.5rem',
            borderTop: '1px solid rgba(217, 203, 184, 0.5)',
            background: 'var(--color-rice-paper)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.8rem',
          }}
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              style={{
                textDecoration: 'none',
                fontSize: '0.82rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'var(--color-charcoal)',
              }}
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onReplayIntro();
            }}
            className="btn-sakura-outline"
            style={{ marginTop: '0.4rem', justifyContent: 'center' }}
          >
            <RotateCcw size={14} />
            Replay 3D Opening
          </button>
        </div>
      )}

      {/* Scroll Progress Hairline */}
      <div
        style={{
          height: '2px',
          width: '100%',
          background: 'rgba(217, 203, 184, 0.35)',
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${(scrollProgress * 100).toFixed(2)}%`,
            background: 'linear-gradient(90deg, #E8B5C1, #B84940)',
            transition: 'width 0.1s linear',
          }}
        />
      </div>

      <style>{`
        @media (max-width: 920px) {
          .desktop-nav-links {
            display: none !important;
          }
          .mobile-nav-trigger {
            display: inline-flex !important;
          }
        }
      `}</style>
    </header>
  );
};
