import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const NODE_COORDS: Record<string, { x: number; y: number }> = {
  organisation: { x: 220, y: 115 },
  students: { x: 220, y: 26 },
  schools: { x: 350, y: 72 },
  families: { x: 350, y: 158 },
  mentors: { x: 90, y: 72 },
  corporate: { x: 90, y: 158 },
};

export const PureIndiaExplorer: React.FC = () => {
  const { pygxStakeholders } = PORTFOLIO_DATA;
  const [selectedId, setSelectedId] = useState(pygxStakeholders[4].id); // Organisation default
  const active = pygxStakeholders.find((s) => s.id === selectedId) ?? pygxStakeholders[0];

  const activeTargets = new Set(active.connections.map((c) => c.target.toLowerCase()));

  return (
    <div style={{ marginTop: 22, display: 'grid', gap: 16 }}>
      {/* Interactive SVG Ecosystem Network */}
      <div className="wf-canvas" style={{ padding: '18px 20px' }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: '#b4b4bd', marginBottom: 8 }}>
          PYGX 6-Stakeholder Network: click any node to inspect touchpoints
        </div>
        <svg
          viewBox="0 0 440 220"
          style={{ width: '100%', maxWidth: 520, height: 'auto', display: 'block', margin: '0 auto' }}
          role="img"
          aria-label="PYGX 6-Stakeholder Network"
        >
          {pygxStakeholders.map((s) => {
            const p1 = NODE_COORDS[s.id];
            const org = NODE_COORDS.organisation;
            if (s.id === 'organisation') return null;
            const highlighted =
              active.id === s.id ||
              active.id === 'organisation' ||
              activeTargets.has(s.label.toLowerCase());
            return (
              <line
                key={`edge-${s.id}`}
                x1={org.x}
                y1={org.y}
                x2={p1.x}
                y2={p1.y}
                stroke={highlighted ? '#7fd6b0' : 'rgba(255,255,255,0.18)'}
                strokeWidth={highlighted ? 2.2 : 1.2}
                strokeDasharray={highlighted ? undefined : '4 4'}
              />
            );
          })}

          {pygxStakeholders.map((s) => {
            const pt = NODE_COORDS[s.id];
            const isSelected = s.id === active.id;
            const shortLabel = s.id === 'corporate' ? 'Corporate' : s.label;
            return (
              <g
                key={s.id}
                onClick={() => setSelectedId(s.id)}
                style={{ cursor: 'pointer' }}
              >
                <rect
                  x={pt.x - 52}
                  y={pt.y - 16}
                  width={104}
                  height={32}
                  rx={16}
                  fill={isSelected ? '#7fd6b0' : '#232329'}
                  stroke={isSelected ? '#ffffff' : 'rgba(255,255,255,0.22)'}
                  strokeWidth={isSelected ? 2 : 1}
                />
                <text
                  x={pt.x}
                  y={pt.y + 4}
                  textAnchor="middle"
                  fontSize="11.5"
                  fontWeight="700"
                  fill={isSelected ? '#0b2219' : '#f5f5f7'}
                  fontFamily="Inter, sans-serif"
                >
                  {shortLabel}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="chips" style={{ marginTop: 0 }}>
        {pygxStakeholders.map((s) => (
          <button
            key={s.id}
            type="button"
            className={`chip ${s.id === active.id ? 'primary' : ''}`}
            onClick={() => setSelectedId(s.id)}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div
        className="fact"
        style={{
          padding: 24,
          background: 'rgba(255,255,255,0.85)',
          borderRadius: 22,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
          <div>
            <span className="kicker">
              <span className="dot" style={{ '--t': '#0d9488' } as React.CSSProperties} />
              {active.role}
            </span>
            <h4 style={{ margin: '6px 0 0', fontSize: 22, fontWeight: 800, letterSpacing: '-0.02em' }}>
              {active.label}
            </h4>
          </div>
          <span className="pill" style={{ alignSelf: 'flex-start', flexShrink: 0 }}>
            {active.connections.length} mapped touchpoints
          </span>
        </div>

        <p style={{ margin: '12px 0 0', fontSize: 15, lineHeight: 1.55, color: 'var(--ink2)' }}>
          {active.description}
        </p>

        <div
          style={{
            marginTop: 18,
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(185px, 1fr))',
            gap: 10,
          }}
        >
          {active.connections.map((c) => (
            <div
              key={`${active.id}-${c.target}`}
              style={{
                padding: '12px 14px',
                borderRadius: 14,
                background: 'rgba(13, 148, 136, 0.07)',
                border: '1px solid rgba(13, 148, 136, 0.18)',
              }}
            >
              <div style={{ fontSize: 12, fontWeight: 700, color: '#0d9488' }}>
                → {c.target}
              </div>
              <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--ink)', marginTop: 3 }}>
                {c.flowLabel}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
