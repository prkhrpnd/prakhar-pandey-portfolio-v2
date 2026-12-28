import React, { useEffect, useState } from 'react';

const NAV_LINKS = [
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'about', label: 'About' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);

      const scrollPos = window.scrollY + window.innerHeight * 0.35;
      let current = '';
      for (const item of [...NAV_LINKS, { id: 'contact', label: 'Contact' }]) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`nav glass ${scrolled ? 'scrolled' : ''}`} aria-label="Primary">
      <a href="#top" className="brand">
        Prakhar Pandey
      </a>
      {NAV_LINKS.map((link) => (
        <a
          key={link.id}
          href={`#${link.id}`}
          className={`l hide-m ${activeId === link.id ? 'on' : ''}`}
        >
          {link.label}
        </a>
      ))}
      <a href="#contact" className="cta">
        Contact
      </a>
    </nav>
  );
};
