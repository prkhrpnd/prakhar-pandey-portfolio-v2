import React, { useState } from 'react';
import { Play, RotateCcw, Check, ArrowRight } from 'lucide-react';

const FUNNEL_STEPS = [
  { step: '01 · Entry', pct: 100, note: 'Initial session start' },
  { step: '02 · Explore', pct: 76, note: 'Active browsing' },
  { step: '03 · Payment Page', pct: 46, note: 'Primary drop-off cluster', highlight: true },
  { step: '04 · Complete', pct: 34, note: 'Retained completion' },
];

const TREND_POINTS = [
  { label: 'Entry', x: 34, y: 46 },
  { label: 'Explore', x: 138, y: 36 },
  { label: 'Interact', x: 244, y: 86 },
  { label: 'Payment', x: 350, y: 112 },
  { label: 'Return', x: 448, y: 94 },
];

const SAMPLE_EVENTS = [
  { id: 'U-101', page: 'Payment', action: 'Close Tab', status: 'Exited' },
  { id: 'U-102', page: 'Landing', action: 'Click CTA', status: 'Completed' },
  { id: 'U-103', page: 'Payment', action: 'Leave Form', status: 'Exited' },
  { id: 'U-104', page: 'Onboarding', action: 'Skip Guide', status: 'Exited' },
  { id: 'U-105', page: 'Pricing', action: 'Start Plan', status: 'Completed' },
  { id: 'U-106', page: 'Payment', action: 'Back Click', status: 'Exited' },
  { id: 'U-107', page: 'Onboarding', action: 'Back Out', status: 'Exited' },
  { id: 'U-108', page: 'Pricing', action: 'Close Modal', status: 'Exited' },
];

const GROUPED_EXITS = [
  { page: 'Payment Page', exits: 3, note: 'Highest friction', highlight: true },
  { page: 'Onboarding', exits: 2, note: 'Mid-flow exit' },
  { page: 'Pricing', exits: 1, note: 'Lowest exit' },
];

const GUIDED_OPTIONS = [
  {
    id: 'funnels',
    label: 'Map Payment Drop-Offs',
    hint: 'Highlights multi-step drop-off checkpoints first.',
  },
  {
    id: 'cohorts',
    label: 'Segment User Journeys',
    hint: 'Groups acquisition channels before surfacing friction.',
  },
  {
    id: 'cta',
    label: 'Streamline Payment CTA',
    hint: 'Isolates one clear checkout action to lower decision load.',
  },
];

export const EvalloLab: React.FC = () => {
  const [ga4View, setGa4View] = useState<'funnel' | 'curve'>('funnel');
  const [sqlExecuted, setSqlExecuted] = useState(false);
  const [figmaView, setFigmaView] = useState<'after' | 'before'>('after');
  const [protoStep, setProtoStep] = useState<'entry' | 'guided' | 'complete'>('entry');
  const [selectedOptionId, setSelectedOptionId] = useState('cta');

  const selectedOption =
    GUIDED_OPTIONS.find((o) => o.id === selectedOptionId) ?? GUIDED_OPTIONS[2];

  return (
    <div style={{ marginTop: 26, display: 'grid', gap: 18 }}>
      {/* Stage 01: GA4 Funnel + Pattern Trace */}
      <div className="fact" style={{ padding: 22 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
          <b style={{ margin: 0, color: 'var(--ink)', fontSize: 15 }}>
            01 · Google Analytics 4: Behavioural &amp; Payment Drop-Off Trace
          </b>
          <div className="wtabs">
            <button
              type="button"
              className={`wtab ${ga4View === 'funnel' ? 'on' : ''}`}
              onClick={() => setGa4View('funnel')}
            >
              Bars &amp; Funnel
            </button>
            <button
              type="button"
              className={`wtab ${ga4View === 'curve' ? 'on' : ''}`}
              onClick={() => setGa4View('curve')}
            >
              Pattern Trace
            </button>
          </div>
        </div>

        {ga4View === 'funnel' ? (
          <div style={{ marginTop: 14, display: 'grid', gap: 10 }}>
            {FUNNEL_STEPS.map((f) => (
              <div key={f.step} style={{ display: 'grid', gap: 4 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                  <span style={{ fontWeight: 700, color: 'var(--ink)' }}>{f.step}</span>
                  <span style={{ color: f.highlight ? '#c62828' : 'var(--mute)', fontWeight: 600 }}>
                    {f.note} ({f.pct}%)
                  </span>
                </div>
                <div
                  style={{
                    height: 10,
                    borderRadius: 999,
                    background: 'rgba(29,29,31,0.07)',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      width: `${f.pct}%`,
                      height: '100%',
                      borderRadius: 999,
                      background: f.highlight ? '#e86362' : '#2e7cf6',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ marginTop: 14 }}>
            <svg viewBox="0 0 490 150" style={{ width: '100%', height: 150, display: 'block' }}>
              <path
                d={`M ${TREND_POINTS.map((p) => `${p.x} ${p.y}`).join(' L ')}`}
                fill="none"
                stroke="#2e7cf6"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {TREND_POINTS.map((pt, i) => (
                <g key={pt.label}>
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={i === 3 ? 6.5 : 5}
                    fill={i === 3 ? '#e86362' : '#2e7cf6'}
                    stroke="#fff"
                    strokeWidth="2"
                  />
                  <text
                    x={pt.x}
                    y={140}
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="600"
                    fill="#6e6e73"
                    fontFamily="Inter, sans-serif"
                  >
                    {pt.label}
                  </text>
                </g>
              ))}
            </svg>
            <p style={{ margin: '6px 0 0', fontSize: 13, color: 'var(--ink2)' }}>
              Examined funnel narrowing and traffic-source splits in GA4 to isolate where mid-flow hesitation occurred on the payment page.
            </p>
          </div>
        )}
      </div>

      {/* Stage 02: SQL Cohort Extraction */}
      <div className="wf-canvas" style={{ borderRadius: 22, padding: 22 }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 10,
          }}
        >
          <div>
            <div style={{ fontSize: 14.5, fontWeight: 700, color: '#fff' }}>
              02 · SQL: Extract Exit Clusters (Illustrative Sample Dataset)
            </div>
            <div style={{ fontSize: 12.5, color: '#a1a1aa', marginTop: 2 }}>
              drop_off_analysis.sql · 8 sample user_events (6 Exited · 2 Completed)
            </div>
          </div>

          <button
            type="button"
            onClick={() => setSqlExecuted((v) => !v)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '8px 14px',
              borderRadius: 999,
              border: 0,
              background: sqlExecuted ? '#7fd6b0' : '#fff',
              color: '#111',
              fontSize: 13,
              fontWeight: 700,
            }}
          >
            {sqlExecuted ? <RotateCcw size={13} /> : <Play size={13} />}
            <span>{sqlExecuted ? 'Show Raw Events' : 'Run Query'}</span>
          </button>
        </div>

        <pre
          style={{
            margin: '14px 0 0',
            padding: '12px 14px',
            borderRadius: 12,
            background: 'rgba(255,255,255,0.06)',
            color: '#8ea2ff',
            fontSize: 12.5,
            lineHeight: 1.5,
            overflowX: 'auto',
            fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
          }}
        >
{`SELECT page_visited, COUNT(*) AS exits
FROM user_events
WHERE session_status = 'Exited'
GROUP BY page_visited
ORDER BY exits DESC;`}
        </pre>

        {!sqlExecuted ? (
          <div style={{ marginTop: 14, overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5 }}>
              <thead>
                <tr style={{ color: '#a1a1aa', textAlign: 'left', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                  <th style={{ padding: '6px 8px' }}>User</th>
                  <th style={{ padding: '6px 8px' }}>Page</th>
                  <th style={{ padding: '6px 8px' }}>Action</th>
                  <th style={{ padding: '6px 8px' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {SAMPLE_EVENTS.map((row) => (
                  <tr key={row.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <td style={{ padding: '6px 8px', color: '#e4e4e7' }}>{row.id}</td>
                    <td style={{ padding: '6px 8px', color: '#fff', fontWeight: 600 }}>{row.page}</td>
                    <td style={{ padding: '6px 8px', color: '#a1a1aa' }}>{row.action}</td>
                    <td
                      style={{
                        padding: '6px 8px',
                        fontWeight: 600,
                        color: row.status === 'Exited' ? '#f87171' : '#7fd6b0',
                      }}
                    >
                      {row.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div style={{ marginTop: 14, display: 'grid', gap: 10 }}>
            {GROUPED_EXITS.map((g) => (
              <div
                key={g.page}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                  padding: '10px 14px',
                  borderRadius: 12,
                  background: g.highlight ? 'rgba(232,99,98,0.16)' : 'rgba(255,255,255,0.06)',
                  border: g.highlight ? '1px solid rgba(232,99,98,0.45)' : '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <div>
                  <div style={{ fontWeight: 700, fontSize: 13.5, color: '#fff' }}>{g.page}</div>
                  <div style={{ fontSize: 12, color: '#b4b4bd' }}>{g.note}</div>
                </div>
                <div style={{ fontWeight: 800, fontSize: 16, color: g.highlight ? '#fca5a5' : '#7fd6b0' }}>
                  {g.exits} exits
                </div>
              </div>
            ))}
            <p style={{ margin: '4px 0 0', fontSize: 12.5, color: '#b4b4bd', lineHeight: 1.45 }}>
              Payment records the highest exit count (3 of 6 exits), confirming the exact bottleneck addressed by the Figma redesign in Stage 03.
            </p>
          </div>
        )}
      </div>

      {/* Stage 03: Figma Payment-Page Redesign */}
      <div className="fact" style={{ padding: 22 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <b style={{ margin: 0, color: 'var(--ink)', fontSize: 15 }}>
            03 · Figma: Payment-Page Redesign (6% to 15% Conversion in 1 Month)
          </b>

          <div className="wtabs">
            <button
              type="button"
              className={`wtab ${figmaView === 'after' ? 'on' : ''}`}
              onClick={() => setFigmaView('after')}
            >
              Interactive Prototype
            </button>
            <button
              type="button"
              className={`wtab ${figmaView === 'before' ? 'on' : ''}`}
              onClick={() => setFigmaView('before')}
            >
              Before · Friction
            </button>
          </div>
        </div>

        {figmaView === 'before' ? (
          <div
            style={{
              marginTop: 14,
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: 10,
            }}
          >
            <div style={{ padding: 14, borderRadius: 14, background: 'rgba(232,99,98,0.1)', border: '1px solid rgba(232,99,98,0.25)' }}>
              <div style={{ fontWeight: 700, fontSize: 13 }}>Clutter</div>
              <div style={{ fontSize: 13, color: 'var(--ink2)', marginTop: 4 }}>
                Equal-weight actions compete for attention on the payment screen.
              </div>
            </div>
            <div style={{ padding: 14, borderRadius: 14, background: 'rgba(232,99,98,0.1)', border: '1px solid rgba(232,99,98,0.25)' }}>
              <div style={{ fontWeight: 700, fontSize: 13 }}>Ambiguity</div>
              <div style={{ fontSize: 13, color: 'var(--ink2)', marginTop: 4 }}>
                No clear step progression indicator during payment confirmation.
              </div>
            </div>
            <div style={{ padding: 14, borderRadius: 14, background: 'rgba(232,99,98,0.1)', border: '1px solid rgba(232,99,98,0.25)' }}>
              <div style={{ fontWeight: 700, fontSize: 13 }}>Drop-Off</div>
              <div style={{ fontSize: 13, color: 'var(--ink2)', marginTop: 4 }}>
                Users hesitate and exit before completing checkout.
              </div>
            </div>
          </div>
        ) : (
          <div
            style={{
              marginTop: 14,
              padding: 18,
              borderRadius: 18,
              background: '#fff',
              border: '1px solid rgba(29,29,31,0.08)',
            }}
          >
            {protoStep === 'entry' && (
              <div>
                <span className="kicker">Stage A · Entry Screen (1/3)</span>
                <div style={{ fontSize: 18, fontWeight: 800, marginTop: 6 }}>
                  Focused Payment Flow Entry
                </div>
                <p style={{ marginTop: 6, fontSize: 14, color: 'var(--ink2)' }}>
                  A single starting cue reduces landing friction before user decision-making.
                </p>
                <button
                  type="button"
                  className="chip primary"
                  style={{ marginTop: 12 }}
                  onClick={() => setProtoStep('guided')}
                >
                  <span>Start Guided Flow</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            )}

            {protoStep === 'guided' && (
              <div>
                <span className="kicker">Stage B · Guided Decision (2/3)</span>
                <div style={{ fontSize: 18, fontWeight: 800, marginTop: 6 }}>
                  Choose Primary UX Priority
                </div>
                <div style={{ marginTop: 12, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {GUIDED_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className={`chip ${selectedOptionId === opt.id ? 'primary' : ''}`}
                      onClick={() => setSelectedOptionId(opt.id)}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
                <p style={{ marginTop: 12, fontSize: 13.5, color: 'var(--ink2)' }}>
                  Preview: {selectedOption.hint}
                </p>
                <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
                  <button
                    type="button"
                    className="chip"
                    onClick={() => setProtoStep('entry')}
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    className="chip primary"
                    onClick={() => setProtoStep('complete')}
                  >
                    <span>Confirm Path</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            )}

            {protoStep === 'complete' && (
              <div>
                <span className="kicker" style={{ color: '#0d9488' }}>
                  <Check size={14} /> Stage C · Flow Complete (3/3)
                </span>
                <div style={{ fontSize: 18, fontWeight: 800, marginTop: 6 }}>
                  Guided Path Confirmed: {selectedOption.label}
                </div>
                <p style={{ marginTop: 6, fontSize: 14, color: 'var(--ink2)' }}>
                  {selectedOption.hint} Documented conversion improved from 6% to 15% within one month of implementing the redesigned payment experience.
                </p>
                <button
                  type="button"
                  className="chip"
                  style={{ marginTop: 12 }}
                  onClick={() => setProtoStep('entry')}
                >
                  Restart Prototype
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
