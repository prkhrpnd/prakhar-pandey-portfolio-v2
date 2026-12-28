import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ModalId, PORTFOLIO_DATA } from '../data/portfolioData';

interface HighlightsSectionProps {
  onOpenModal: (id: ModalId) => void;
}

export const HighlightsSection: React.FC<HighlightsSectionProps> = ({ onOpenModal }) => {
  const { highlights } = PORTFOLIO_DATA;
  const [activeIndex, setActiveIndex] = useState(0);
  const current = highlights[activeIndex];

  return (
    <section id="highlights" className="sec wrap">
      <div className="rv">
        <h2>Highlights</h2>
        <p className="lead">
          Four areas of work, one click each.
        </p>
      </div>

      <div className="tabs glass rv d1" role="tablist" aria-label="Highlight categories">
        {highlights.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={idx === activeIndex}
            className={`tab ${idx === activeIndex ? 'on' : ''}`}
            onClick={() => setActiveIndex(idx)}
          >
            {item.tabLabel}
          </button>
        ))}
      </div>

      <div className="stage glass rv d2" role="tabpanel">
        <div key={current.id} className="panel">
          <div>
            <span className="kicker">
              <span className="dot" style={{ '--t': current.accent } as React.CSSProperties} />
              {current.kicker}
            </span>
            <h3>{current.headline}</h3>
            <p>{current.description}</p>
            <div className="panel-actions">
              <button
                type="button"
                className="btn dark"
                onClick={() => onOpenModal(current.modalId)}
              >
                <span>{current.ctaLabel}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="stage-visual-wrap">
            <div className="hl-logos-float" aria-label="Featured organisations">
              {current.visualLogos.map((logo) => (
                <img
                  key={logo.src}
                  src={logo.src}
                  alt={logo.alt}
                  className={logo.tall ? 'hl-logo-tall' : undefined}
                />
              ))}
            </div>

            <div
              className="stage-visual"
              style={{ '--t': current.accent } as React.CSSProperties}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div className="wdots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="kicker">{current.visualTitle}</span>
              </div>

              <div style={{ margin: '18px 0 12px' }}>
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: 'var(--mute)',
                    marginBottom: 12,
                  }}
                >
                  {current.visualSubtitle}
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                    gap: 10,
                  }}
                >
                  {current.visualMetrics.map((m) => (
                    <div
                      key={m.label}
                      style={{
                        background: 'rgba(255,255,255,0.82)',
                        border: '1px solid rgba(255,255,255,0.95)',
                        borderRadius: 16,
                        padding: '13px 12px',
                      }}
                    >
                      <div style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--mute)' }}>
                        {m.label}
                      </div>
                      <div
                        style={{
                          fontSize: 15,
                          fontWeight: 800,
                          letterSpacing: '-0.02em',
                          color: 'var(--ink)',
                          marginTop: 4,
                        }}
                      >
                        {m.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pill-list" style={{ marginTop: 0 }}>
                {current.visualTags.map((tag) => (
                  <span key={tag} className="pill">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
