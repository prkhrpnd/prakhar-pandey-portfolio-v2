import React, { useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ModalId, PORTFOLIO_DATA } from '../data/portfolioData';

interface ExperienceSectionProps {
  onOpenModal: (id: ModalId) => void;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({ onOpenModal }) => {
  const { experienceEntries } = PORTFOLIO_DATA;
  const [activeIdx, setActiveIdx] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const active = experienceEntries[activeIdx];

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let next = idx;
    if (e.key === 'ArrowRight') next = (idx + 1) % experienceEntries.length;
    else if (e.key === 'ArrowLeft') next = (idx - 1 + experienceEntries.length) % experienceEntries.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = experienceEntries.length - 1;
    else return;

    e.preventDefault();
    setActiveIdx(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="experience" className="sec wrap">
      <div className="rv">
        <h2>Experience</h2>
        <p className="lead">
          Shipping product and growth initiatives, building sales-funnel clarity, automating candidate workflows, and structuring NGO operations.
        </p>
      </div>

      <div className="rv d1">
        <div
          className="tabs glass exp-tabs"
          role="tablist"
          aria-label="Work experience companies"
        >
          {experienceEntries.map((item, idx) => (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              id={`exp-tab-${item.id}`}
              type="button"
              role="tab"
              aria-selected={idx === activeIdx}
              aria-controls={`exp-panel-${item.id}`}
              tabIndex={idx === activeIdx ? 0 : -1}
              className={`tab ${idx === activeIdx ? 'on' : ''}`}
              onClick={() => setActiveIdx(idx)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
            >
              {item.tabLabel}
            </button>
          ))}
        </div>

        <div
          id={`exp-panel-${active.id}`}
          role="tabpanel"
          aria-labelledby={`exp-tab-${active.id}`}
          className="exp-panel glass"
        >
          <div key={active.id} className="exp-content">
            <div className="exp-head">
              <div className="exp-brand">
                <div className="exp-logo">
                  <img src={active.logoSrc} alt={active.logoAlt} />
                </div>
                <div className="exp-heading">
                  <h3>{active.company}</h3>
                  <p className="exp-meta">{active.metaLine}</p>
                </div>
              </div>

              <button
                type="button"
                className="copy-btn exp-cta"
                onClick={() => onOpenModal(active.id)}
              >
                <span>{active.actionLabel}</span>
                <ArrowRight size={13} aria-hidden="true" />
              </button>
            </div>

            <p className="exp-summary">{active.summary}</p>

            <ul className="exp-bullets">
              {active.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
