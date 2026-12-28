import React from 'react';
import { WorkflowDefinition, WorkflowNode } from '../data/portfolioData';

const KIND_COLOR: Record<WorkflowNode['kind'], string> = {
  trigger: '#ffffff',
  ai: '#8ea2ff',
  data: '#7fd6b0',
  logic: '#5c5a66',
};

const KIND_TEXT: Record<WorkflowNode['kind'], string> = {
  trigger: '#1d1d1f',
  ai: '#10142c',
  data: '#0b2219',
  logic: '#f5f5f7',
};

export const WorkflowGraph: React.FC<{ workflow: WorkflowDefinition }> = ({ workflow }) => {
  const { nodes } = workflow;
  const nodeW = 148;
  const gap = 42;
  const svgW = nodes.length * nodeW + (nodes.length - 1) * gap + 24;
  const svgH = 112;

  return (
    <div className="wf-wrap">
      <div className="wf-head">
        <h4>{workflow.title}</h4>
        <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--mute)' }}>
          {workflow.subtitle}
        </span>
      </div>

      <div className="wf-canvas">
        <svg
          width={svgW}
          height={svgH}
          viewBox={`0 0 ${svgW} ${svgH}`}
          role="img"
          aria-label={workflow.title}
          style={{ display: 'block', minWidth: svgW }}
        >
          {nodes.map((node, i) => {
            const x = 12 + i * (nodeW + gap);
            const y = 20;
            const cxEnd = x + nodeW;
            const nextX = x + nodeW + gap;
            const midY = y + 34;

            return (
              <g key={node.id}>
                {i < nodes.length - 1 && (
                  <>
                    <line
                      x1={cxEnd}
                      y1={midY}
                      x2={nextX}
                      y2={midY}
                      stroke="rgba(255,255,255,0.28)"
                      strokeWidth="2"
                      strokeDasharray="4 4"
                    />
                    <circle cx={nextX - 4} cy={midY} r="3" fill="rgba(255,255,255,0.65)" />
                  </>
                )}

                <rect
                  x={x}
                  y={y}
                  width={nodeW}
                  height={68}
                  rx={14}
                  fill={KIND_COLOR[node.kind]}
                  stroke="rgba(255,255,255,0.18)"
                  strokeWidth="1"
                />
                <text
                  x={x + nodeW / 2}
                  y={y + 29}
                  textAnchor="middle"
                  fill={KIND_TEXT[node.kind]}
                  fontSize="12.5"
                  fontWeight="700"
                  fontFamily="Inter, sans-serif"
                >
                  {node.label}
                </text>
                {node.sublabel && (
                  <text
                    x={x + nodeW / 2}
                    y={y + 47}
                    textAnchor="middle"
                    fill={KIND_TEXT[node.kind]}
                    opacity="0.78"
                    fontSize="10.5"
                    fontWeight="500"
                    fontFamily="Inter, sans-serif"
                  >
                    {node.sublabel}
                  </text>
                )}
              </g>
            );
          })}
        </svg>

        <div className="wf-legend">
          <span>
            <i className="wf-swatch" style={{ background: '#ffffff', outline: '1px solid #ccc' }} />
            Trigger / Intake
          </span>
          <span>
            <i className="wf-swatch" style={{ background: '#8ea2ff' }} />
            Analytics / AI
          </span>
          <span>
            <i className="wf-swatch" style={{ background: '#7fd6b0' }} />
            Data / SQL
          </span>
          <span>
            <i className="wf-swatch" style={{ background: '#5c5a66' }} />
            Strategy / UX
          </span>
        </div>
      </div>
    </div>
  );
};
