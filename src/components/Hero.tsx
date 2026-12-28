import React from 'react';
import { ArrowDown } from 'lucide-react';
import { ModalId, PORTFOLIO_DATA } from '../data/portfolioData';

interface HeroProps {
  onOpenModal: (id: ModalId) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenModal }) => {
  const { brand, heroFloats } = PORTFOLIO_DATA;

  return (
    <header id="top" className="hero wrap">
      <p className="eyebrow">{brand.headline}</p>
      <h1>
        {brand.heroTitleTop} {brand.heroTitleAccent}
      </h1>
      <p className="sub">{brand.positioning}</p>

      <div className="hero-actions">
        <a href="#experience" className="btn dark">
          See the work
        </a>
        <a href="#projects" className="btn light">
          View case studies
        </a>
      </div>

      <div className="floats" aria-label="Featured work previews">
        {heroFloats.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`fwin ${item.position}`}
            onClick={() => onOpenModal(item.id)}
          >
            <div className="wdots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <div className="fwin-body">
              <div className="fwin-logo">
                <img src={item.logoSrc} alt={item.logoAlt} loading="eager" />
              </div>
              <div className="ftitle">{item.title}</div>
              <div className="fkick">{item.kicker}</div>
              <p className="fsub">{item.subtitle}</p>
            </div>
          </button>
        ))}
      </div>

      <a
        href="#highlights"
        className="scroll-cue"
        style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
      >
        <span>Scroll to explore</span>
        <ArrowDown size={13} aria-hidden="true" />
      </a>
    </header>
  );
};
