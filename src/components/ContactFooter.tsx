import React from 'react';
import { ArrowUpRight, Phone } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface ContactFooterProps {
  onCopy: (value: string, label: string) => void;
}

export const ContactFooter: React.FC<ContactFooterProps> = ({ onCopy }) => {
  const { brand } = PORTFOLIO_DATA;

  return (
    <>
      <section id="contact" className="contact glass wrap rv">
        <h2>Let’s build something meaningful.</h2>
        <p className="lead" style={{ marginTop: 14 }}>
          Open to Product Management, Product Growth, and Strategy opportunities.
        </p>

        <div className="cgrid">
          <div className="cbox">
            <span className="cbox-label">Email</span>
            <a href={`mailto:${brand.email}`} className="cbox-val">
              {brand.email}
            </a>
            <div className="cbox-actions">
              <button
                type="button"
                className="copy-btn"
                onClick={() => onCopy(brand.email, 'Email copied')}
              >
                Copy
              </button>
              <a
                href={`mailto:${brand.email}`}
                className="copy-btn"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
              >
                <span>Write</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="cbox">
            <span className="cbox-label">Phone</span>
            <a href={`tel:${brand.phoneHref}`} className="cbox-val">
              {brand.phone}
            </a>
            <div className="cbox-actions">
              <button
                type="button"
                className="copy-btn"
                onClick={() => onCopy(brand.phone, 'Phone number copied')}
              >
                Copy
              </button>
              <a
                href={`tel:${brand.phoneHref}`}
                className="copy-btn"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
              >
                <Phone size={12} aria-hidden="true" />
                <span>Call</span>
              </a>
            </div>
          </div>

          <div className="cbox">
            <span className="cbox-label">LinkedIn</span>
            <a
              href={brand.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="cbox-val"
            >
              {brand.linkedinLabel}
            </a>
            <div className="cbox-actions">
              <a
                href={brand.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="copy-btn"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
              >
                <span>Open profile</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <button
                type="button"
                className="copy-btn"
                onClick={() => onCopy(brand.linkedin, 'LinkedIn URL copied')}
              >
                Copy
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer wrap">
        <span>{brand.name}</span>
        <span>{brand.location}</span>
      </footer>
    </>
  );
};
