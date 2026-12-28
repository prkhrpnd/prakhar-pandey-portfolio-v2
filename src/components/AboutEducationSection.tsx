import React from 'react';
import { GraduationCap } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const AboutEducationSection: React.FC = () => {
  const { education, toolkitGroups } = PORTFOLIO_DATA;

  return (
    <section id="about" className="sec wrap">
      <div className="rv">
        <h2>Thinking &amp; background</h2>
        <p className="lead">
          Structured product thinking, grounded in data: clarity before speed.
        </p>
      </div>

      <div className="about-grid">
        <div className="panel-card glass rv">
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <img
              src="/prakhar.png"
              alt="Prakhar Pandey"
              width={54}
              height={54}
              style={{
                width: 54,
                height: 54,
                borderRadius: '50%',
                objectFit: 'cover',
                objectPosition: 'top center',
                border: '2px solid rgba(255,255,255,0.9)',
                boxShadow: '0 6px 16px -4px rgba(30,40,80,0.22)',
                flexShrink: 0,
              }}
            />
            <div>
              <span className="kicker">How I work</span>
              <h3
                style={{
                  margin: '4px 0 0',
                  fontSize: 'clamp(22px, 2.5vw, 28px)',
                  fontWeight: 800,
                  letterSpacing: '-0.025em',
                  lineHeight: 1.12,
                }}
              >
                Dissecting ambiguous problems into clear decisions.
              </h3>
            </div>
          </div>

          <p
            style={{
              margin: '16px 0 0',
              fontSize: 15.5,
              lineHeight: 1.6,
              color: 'var(--ink2)',
            }}
          >
            I enjoy finding where users hesitate, where internal operations lose momentum, and how better systems restore flow. Across internships, NGO consulting, and case competitions, I combine user discovery, SQL and analytics, and rapid prototyping to ship clear solutions.
          </p>

          <div style={{ marginTop: 24, display: 'grid', gap: 16 }}>
            {toolkitGroups.map((tg) => (
              <div key={tg.group}>
                <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--mute)' }}>
                  {tg.group}
                </div>
                <div className="pill-list" style={{ marginTop: 8 }}>
                  {tg.items.map((skill) => (
                    <span key={skill} className="pill">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          className="panel-card glass rv d1"
          style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 22 }}
        >
          <div>
            <span className="kicker">
              <GraduationCap size={14} aria-hidden="true" />
              <span>Education · Integrated Pathway</span>
            </span>

            <div style={{ marginTop: 14, display: 'grid', gap: 14 }}>
              {education.milestones.map((m) => (
                <div
                  key={m.id}
                  style={{
                    padding: '16px 18px',
                    borderRadius: 18,
                    background: 'rgba(255,255,255,0.68)',
                    border: '1px solid rgba(29,29,31,0.06)',
                  }}
                >
                  <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--mute)' }}>
                    {m.stage}
                  </div>
                  <h3
                    style={{
                      margin: '4px 0 0',
                      fontSize: 18.5,
                      fontWeight: 800,
                      letterSpacing: '-0.02em',
                      lineHeight: 1.2,
                      color: 'var(--ink)',
                    }}
                  >
                    {m.institution}
                  </h3>
                  <p
                    style={{
                      margin: '4px 0 0',
                      fontSize: 14,
                      fontWeight: 600,
                      color: 'var(--ink2)',
                    }}
                  >
                    {m.degree}
                  </p>
                  <div className="pill-list" style={{ marginTop: 10 }}>
                    {m.cgpa && (
                      <span className="pill" style={{ background: '#fff', color: 'var(--ink)' }}>
                        CGPA: {m.cgpa}
                      </span>
                    )}
                    <span className="pill">{m.graduation}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            style={{
              paddingTop: 18,
              borderTop: '1px solid var(--line)',
            }}
          >
            <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--mute)', marginBottom: 10 }}>
              Campus &amp; Leadership
            </div>
            <div style={{ display: 'grid', gap: 8 }}>
              {education.engagements.map((eng) => (
                <div
                  key={eng.org}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: 10,
                    fontSize: 13.5,
                  }}
                >
                  <span style={{ fontWeight: 600, color: 'var(--ink)' }}>{eng.role}</span>
                  <span style={{ color: 'var(--mute)', textAlign: 'right' }}>{eng.org}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
