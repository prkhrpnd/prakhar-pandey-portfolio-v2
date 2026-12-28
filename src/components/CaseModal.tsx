import React, { useEffect, useState } from 'react';
import { ArrowUpRight, FileText, X } from 'lucide-react';
import { ModalId, PORTFOLIO_DATA } from '../data/portfolioData';
import { WorkflowGraph } from './WorkflowGraph';
import { EvalloLab } from './EvalloLab';
import { PureIndiaExplorer } from './PureIndiaExplorer';

interface CaseModalProps {
  modalId: ModalId | null;
  onClose: () => void;
}

export const CaseModal: React.FC<CaseModalProps> = ({ modalId, onClose }) => {
  const data = modalId ? PORTFOLIO_DATA.modals[modalId] : null;
  const [tabIdx, setTabIdx] = useState(0);
  const [offerAvailable, setOfferAvailable] = useState<boolean | null>(null);
  const [showOfferViewer, setShowOfferViewer] = useState(false);

  useEffect(() => {
    setTabIdx(0);
    setShowOfferViewer(false);
    setOfferAvailable(null);
  }, [modalId]);

  // Verify whether a real PDF file has been placed at data.offerLetterPath
  useEffect(() => {
    if (!data?.offerLetterPath) return;
    let cancelled = false;
    const path = data.offerLetterPath;

    fetch(path, { method: 'HEAD' })
      .then((res) => {
        if (cancelled) return;
        const ctype = res.headers.get('content-type') ?? '';
        setOfferAvailable(res.ok && ctype.toLowerCase().includes('application/pdf'));
      })
      .catch(() => {
        if (!cancelled) setOfferAvailable(false);
      });

    return () => {
      cancelled = true;
    };
  }, [data?.offerLetterPath]);

  useEffect(() => {
    if (!modalId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [modalId, onClose]);

  if (!data) return null;

  const activeTab = data.tabs[tabIdx] ?? data.tabs[0];

  return (
    <div
      className="scrim"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="win">
        <div className="whead">
          <div>
            <span className="kicker">
              <span className="dot" style={{ '--t': data.accent } as React.CSSProperties} />
              {data.kicker}
            </span>
            <h2 id="modal-title">{data.title}</h2>
          </div>

          <button
            type="button"
            className="xbtn"
            aria-label="Close case study"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>

        {(data.tabs.length > 1 || data.offerLetterPath) && (
          <div className="wtabs-wrap" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
            {data.tabs.length > 1 ? (
              <div className="wtabs" role="tablist">
                {data.tabs.map((tab, idx) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={!showOfferViewer && idx === tabIdx}
                    className={`wtab ${!showOfferViewer && idx === tabIdx ? 'on' : ''}`}
                    onClick={() => {
                      setShowOfferViewer(false);
                      setTabIdx(idx);
                    }}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            ) : (
              <div className="wtabs" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={!showOfferViewer}
                  className={`wtab ${!showOfferViewer ? 'on' : ''}`}
                  onClick={() => setShowOfferViewer(false)}
                >
                  {activeTab.label}
                </button>
              </div>
            )}

            {data.offerLetterPath && (
              <div>
                {offerAvailable ? (
                  <button
                    type="button"
                    className={`chip ${showOfferViewer ? 'primary' : ''}`}
                    onClick={() => setShowOfferViewer((v) => !v)}
                    style={{ padding: '8px 15px', fontSize: 13.5 }}
                  >
                    <FileText size={14} aria-hidden="true" />
                    <span>{showOfferViewer ? 'Back to Workflows' : 'View Offer Letter'}</span>
                  </button>
                ) : (
                  <span
                    className="chip"
                    aria-disabled="true"
                    style={{
                      padding: '8px 14px',
                      fontSize: 13,
                      color: 'var(--mute)',
                      cursor: 'default',
                      transform: 'none',
                    }}
                  >
                    <FileText size={13} aria-hidden="true" />
                    <span>Offer letter coming soon</span>
                  </span>
                )}
              </div>
            )}
          </div>
        )}

        <div className="wbody">
          {showOfferViewer && data.offerLetterPath && offerAvailable ? (
            <div>
              <span className="kicker">Official Document</span>
              <h3>{data.title} Offer Letter</h3>
              <div className="chips">
                <a
                  href={data.offerLetterPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="chip primary"
                >
                  <span>Open PDF in new tab</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                <a
                  href={data.offerLetterPath}
                  download
                  className="chip"
                >
                  <span>Download PDF</span>
                </a>
              </div>
              {data.offerPreviewPath ? (
                <div
                  style={{
                    marginTop: 20,
                    borderRadius: 20,
                    overflow: 'hidden',
                    border: '1px solid var(--line)',
                    background: '#fff',
                    boxShadow: '0 16px 40px -18px rgba(30,40,80,0.2)',
                    maxWidth: 740,
                  }}
                >
                  <img
                    src={data.offerPreviewPath}
                    alt={`${data.title} Official Offer Letter`}
                    style={{ width: '100%', height: 'auto', display: 'block' }}
                  />
                </div>
              ) : (
                <div
                  style={{
                    marginTop: 20,
                    borderRadius: 20,
                    overflow: 'hidden',
                    border: '1px solid var(--line)',
                    background: '#fff',
                    height: 'min(54svh, 460px)',
                  }}
                >
                  <iframe
                    src={`${data.offerLetterPath}#toolbar=0&navpanes=0&view=FitH`}
                    title={`${data.title} Offer Letter`}
                    style={{ width: '100%', height: '100%', border: 0 }}
                  />
                </div>
              )}
            </div>
          ) : (
            <>
              <span className="kicker">{activeTab.eyebrow}</span>
              <h3>{activeTab.headline}</h3>
              <p className="wlead">{activeTab.lead}</p>

              {data.submissionUrl && (
                <div className="chips">
                  <a
                    href={data.submissionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="chip primary"
                  >
                    <span>{data.submissionLabel ?? 'View Submission'}</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
              )}

              {activeTab.facts.length > 0 && (
                <div className="facts">
                  {activeTab.facts.map((fact) => (
                    <div key={fact.label} className="fact">
                      <b>{fact.label}</b>
                      <p>{fact.text}</p>
                    </div>
                  ))}
                </div>
              )}

              {activeTab.workflow && <WorkflowGraph workflow={activeTab.workflow} />}

              {activeTab.interactive === 'evallo-lab' && <EvalloLab />}
              {activeTab.interactive === 'pure-stakeholders' && <PureIndiaExplorer />}

              {activeTab.steps && activeTab.steps.length > 0 && (
                <ol className="steps">
                  {activeTab.steps.map((step, idx) => (
                    <li key={step}>
                      <span className="snum">{idx + 1}</span>
                      <span style={{ fontSize: 15, lineHeight: 1.5, color: 'var(--ink)' }}>
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
