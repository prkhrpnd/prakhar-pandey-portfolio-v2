import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { CardTileItem, ModalId } from '../data/portfolioData';

interface WorkCardProps {
  item: CardTileItem;
  delayClass?: string;
  onOpen: (id: ModalId) => void;
}

function CoverArtwork({ kind }: { kind: CardTileItem['coverKind'] }) {
  if (kind === 'product-space') {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
        <img
          src="/logos/product-space-mark.webp"
          alt="The Product Space"
          style={{ height: 34, width: 'auto', objectFit: 'contain' }}
        />
        <span
          style={{
            fontSize: 20,
            fontWeight: 800,
            letterSpacing: '-0.03em',
            color: 'var(--ink)',
            whiteSpace: 'nowrap',
          }}
        >
          Product Space
        </span>
      </div>
    );
  }

  if (kind === 'evallo') {
    return (
      <img
        src="/logos/evallo-logo.png"
        alt="Evallo.ai"
        style={{ maxHeight: 36, maxWidth: '72%', width: 'auto', height: 'auto', objectFit: 'contain' }}
      />
    );
  }

  if (kind === 'interviewbuddy') {
    return (
      <img
        src="/logos/interviewbuddy-light.svg"
        alt="InterviewBuddy"
        style={{ maxHeight: 42, maxWidth: '76%', width: 'auto', height: 'auto', objectFit: 'contain' }}
      />
    );
  }

  if (kind === 'pure-india') {
    return (
      <img
        src="/logos/pureindia-header.webp"
        alt="PURE India Trust"
        style={{
          maxHeight: 74,
          maxWidth: '72%',
          width: 'auto',
          height: 'auto',
          objectFit: 'contain',
          borderRadius: 8,
        }}
      />
    );
  }

  if (kind === 'pure-india-project') {
    return (
      <img
        src="/logos/pureindia-header.webp"
        alt="PURE India Trust"
        style={{
          maxHeight: 126,
          maxWidth: '82%',
          width: 'auto',
          height: 'auto',
          objectFit: 'contain',
          borderRadius: 10,
        }}
      />
    );
  }

  if (kind === 'bits-fancode') {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12 }}>
        <img
          src="/logos/bits-goa.svg"
          alt="BITS Pilani Goa Campus"
          style={{ height: 40, width: 'auto', objectFit: 'contain', flexShrink: 0 }}
        />
        <span style={{ fontSize: 16, fontWeight: 700, color: 'var(--mute)' }}>×</span>
        <img
          src="/logos/fancode.png"
          alt="FanCode"
          style={{ height: 26, maxWidth: 118, width: 'auto', objectFit: 'contain' }}
        />
      </div>
    );
  }

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexWrap: 'wrap',
        gap: 10,
        width: '100%',
      }}
    >
      <img
        src="/logos/blissclub.png"
        alt="BlissClub"
        style={{
          height: 24,
          maxWidth: '42%',
          width: 'auto',
          objectFit: 'contain',
          flexShrink: 0,
        }}
      />
      <span style={{ fontSize: 16, fontWeight: 700, color: 'var(--mute)', lineHeight: 1 }}>×</span>
      <img
        src="/logos/iimb.png"
        alt="IIM Bangalore"
        style={{
          height: 28,
          maxWidth: '46%',
          width: 'auto',
          objectFit: 'contain',
          flexShrink: 0,
        }}
      />
    </div>
  );
}

export const WorkCard: React.FC<WorkCardProps> = ({ item, delayClass = '', onOpen }) => {
  const accentStyle = { '--t': item.accent } as React.CSSProperties;
  const isDual = item.coverKind === 'blissclub-iimb';

  return (
    <article className={`tile glass rv ${delayClass}`} style={accentStyle}>
      <div
        className={`cov ${isDual ? 'cov-dual' : ''}`}
        onClick={() => onOpen(item.id)}
        style={{ cursor: 'pointer' }}
        role="button"
        tabIndex={0}
        aria-label={`Open ${item.title}`}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpen(item.id);
          }
        }}
      >
        <div className="cov-art" style={{ width: '100%' }}>
          <CoverArtwork kind={item.coverKind} />
        </div>
      </div>

      <div className="bd">
        <span className="kicker">
          <span className="dot" />
          {item.kicker}
        </span>

        <h3 className="n">{item.title}</h3>
        {item.meta && <p className="meta">{item.meta}</p>}
        {item.submeta && <p className="submeta">{item.submeta}</p>}
        <p className="d">{item.summary}</p>

        {item.submissionUrl && (
          <div style={{ marginTop: 12 }}>
            <a
              href={item.submissionUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
                fontSize: 12.5,
                fontWeight: 600,
                padding: '5px 11px',
                borderRadius: 999,
                background: 'rgba(29,29,31,0.06)',
                color: 'var(--ink)',
                whiteSpace: 'nowrap',
              }}
            >
              <span>View Submission</span>
              <ArrowUpRight size={12} aria-hidden="true" />
            </a>
          </div>
        )}

        <div className="ft">
          <button
            type="button"
            onClick={() => onOpen(item.id)}
            style={{
              border: 0,
              background: 'transparent',
              padding: 0,
              fontWeight: 600,
              fontSize: 14,
              color: 'var(--ink)',
              whiteSpace: 'nowrap',
            }}
          >
            {item.footerLabel}
          </button>

          <button
            type="button"
            className="open"
            aria-label={`Open ${item.title} details`}
            onClick={() => onOpen(item.id)}
          >
            <ArrowRight size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
};
