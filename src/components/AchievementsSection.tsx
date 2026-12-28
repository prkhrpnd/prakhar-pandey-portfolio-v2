import React from 'react';
import { ArrowRight, ArrowUpRight, Award } from 'lucide-react';
import { ModalId, PORTFOLIO_DATA } from '../data/portfolioData';

interface AchievementsSectionProps {
  onOpenModal: (id: ModalId) => void;
}

export const AchievementsSection: React.FC<AchievementsSectionProps> = ({ onOpenModal }) => {
  const { achievements, additionalFinals } = PORTFOLIO_DATA;

  return (
    <section id="achievements" className="sec wrap">
      <div className="rv">
        <h2>Achievements</h2>
        <p className="lead">
          Tested across national product management and strategy arenas at IIM Bangalore, BITS Goa, FLAME University, and IIM Indore.
        </p>
      </div>

      <div className="ach-grid">
        {achievements.map((item, idx) => (
          <article
            key={item.id}
            className={`ach-card glass rv ${idx === 1 ? 'd1' : idx === 2 ? 'd2' : ''}`}
            style={{
              background: `radial-gradient(120% 120% at 20% 0%, #fff 0%, color-mix(in srgb, ${item.accent} 10%, rgba(255,255,255,0.72)) 100%)`,
            }}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <span className="ach-badge">
                  <Award size={14} style={{ color: item.accent }} aria-hidden="true" />
                  <span>{item.badge}</span>
                </span>
                <span style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--mute)' }}>
                  {item.institution}
                </span>
              </div>

              <h3
                style={{
                  margin: '18px 0 0',
                  fontSize: 22,
                  fontWeight: 800,
                  letterSpacing: '-0.02em',
                  lineHeight: 1.15,
                  color: 'var(--ink)',
                }}
              >
                {item.title}
              </h3>

              <p
                style={{
                  margin: '10px 0 0',
                  fontSize: 14.5,
                  lineHeight: 1.5,
                  color: 'var(--ink2)',
                }}
              >
                {item.detail}
              </p>
            </div>

            {(item.submissionUrl || item.modalId) && (
              <div style={{ marginTop: 20, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {item.modalId && (
                  <button
                    type="button"
                    className="copy-btn"
                    onClick={() => onOpenModal(item.modalId!)}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
                  >
                    <span>Case breakdown</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </button>
                )}
                {item.submissionUrl && (
                  <a
                    href={item.submissionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="copy-btn"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 5,
                      background: 'var(--ink)',
                      color: '#fff',
                    }}
                  >
                    <span>View Submission</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </article>
        ))}
      </div>

      <div className="ach-extra glass rv d2">
        <span style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--ink)' }}>
          Additional National Finals &amp; Podiums (8+ total)
        </span>
        <div className="pill-list" style={{ marginTop: 0 }}>
          {additionalFinals.map((entry) => (
            <span key={entry} className="pill">
              {entry}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
