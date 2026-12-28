import { useCallback, useEffect, useState } from 'react';
import { ModalId, PORTFOLIO_DATA } from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { HighlightsSection } from './components/HighlightsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { WorkCard } from './components/WorkCard';
import { AchievementsSection } from './components/AchievementsSection';
import { NumbersSection } from './components/NumbersSection';
import { AboutEducationSection } from './components/AboutEducationSection';
import { ContactFooter } from './components/ContactFooter';
import { CaseModal } from './components/CaseModal';

const VALID_MODALS: ModalId[] = [
  'product-space',
  'evallo',
  'interviewbuddy',
  'pure-india',
  'fancode',
  'blissclub',
  'numero-uno',
  'museumx',
];

export function App() {
  const [activeModal, setActiveModal] = useState<ModalId | null>(null);
  const [toastMsg, setToastMsg] = useState('');
  const [toastVisible, setToastVisible] = useState(false);

  // Sync URL hash for deep-linking to case modals
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace('#', '') as ModalId;
      if (VALID_MODALS.includes(hash)) {
        setActiveModal(hash);
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const openModal = useCallback((id: ModalId) => {
    setActiveModal(id);
    window.history.replaceState(null, '', `#${id}`);
  }, []);

  const closeModal = useCallback(() => {
    setActiveModal(null);
    if (VALID_MODALS.includes(window.location.hash.replace('#', '') as ModalId)) {
      window.history.replaceState(null, '', window.location.pathname);
    }
  }, []);

  // Scroll reveal observer
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('.rv'));
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      elements.forEach((el) => el.classList.add('in'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleCopy = useCallback(async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Fallback for restricted contexts
    }
    setToastMsg(label);
    setToastVisible(true);
  }, []);

  useEffect(() => {
    if (!toastVisible) return;
    const t = window.setTimeout(() => setToastVisible(false), 2200);
    return () => window.clearTimeout(t);
  }, [toastVisible, toastMsg]);

  return (
    <>
      {/* Ambient pastel orb canvas */}
      <div className="env" aria-hidden="true">
        <div className="orb orb1" />
        <div className="orb orb2" />
        <div className="orb orb3" />
        <div className="orb orb4" />
      </div>

      <Navbar />

      <main>
        <Hero onOpenModal={openModal} />

        <HighlightsSection onOpenModal={openModal} />

        <ExperienceSection onOpenModal={openModal} />

        {/* Selected Projects */}
        <section id="projects" className="sec wrap">
          <div className="rv">
            <h2>Selected projects</h2>
            <p className="lead">
              Case competitions and consulting blueprints across sports monetization, D2C strategy, and NGO operations.
            </p>
          </div>

          <div className="grid-3">
            {PORTFOLIO_DATA.projectCards.map((card, idx) => (
              <WorkCard
                key={card.id}
                item={card}
                delayClass={idx === 1 ? 'd1' : idx === 2 ? 'd2' : ''}
                onOpen={openModal}
              />
            ))}
          </div>
        </section>

        <AchievementsSection onOpenModal={openModal} />

        <NumbersSection />

        <AboutEducationSection />

        <ContactFooter onCopy={handleCopy} />
      </main>

      <CaseModal modalId={activeModal} onClose={closeModal} />

      <div className={`toast ${toastVisible ? 'show' : ''}`} role="status" aria-live="polite">
        {toastMsg}
      </div>
    </>
  );
}

export default App;
