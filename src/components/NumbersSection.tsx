import React, { useEffect, useRef, useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const NumbersSection: React.FC = () => {
  const { numbers } = PORTFOLIO_DATA;
  const sectionRef = useRef<HTMLElement>(null);
  const [counts, setCounts] = useState<number[]>(() => numbers.map(() => 0));
  const animatedRef = useRef(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setCounts(numbers.map((n) => n.target));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !animatedRef.current) {
          animatedRef.current = true;
          const start = performance.now();
          const duration = 620;

          const tick = (now: number) => {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            setCounts(numbers.map((n) => Math.round(n.target * eased)));
            if (p < 1) requestAnimationFrame(tick);
          };

          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [numbers]);

  return (
    <section id="numbers" ref={sectionRef} className="sec wrap">
      <div className="rv">
        <h2>In numbers</h2>
        <p className="lead">
          Verified competition milestones and project scope, with no inflated claims.
        </p>
      </div>

      <div className="nums">
        {numbers.map((n, idx) => (
          <div
            key={n.label}
            className={`num glass rv ${idx === 1 ? 'd1' : idx === 2 ? 'd2' : idx === 3 ? 'd3' : ''}`}
          >
            <b>
              {n.prefix ?? ''}
              {counts[idx]}
              {n.suffix ?? ''}
            </b>
            <span>{n.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
};
