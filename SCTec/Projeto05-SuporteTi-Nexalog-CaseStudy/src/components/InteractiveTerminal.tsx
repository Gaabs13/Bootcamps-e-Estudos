import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  FileSearch,
  ListOrdered,
  Play,
  RotateCcw,
  Terminal,
  X,
} from 'lucide-react';
import {
  CASE_METADATA,
  DIAGNOSTIC_STAGES,
  EVIDENCES,
  type EvidenceRecord,
  type ProcedureStatus,
} from '../data/caseData';

interface InteractiveTerminalProps {
  isOpen: boolean;
  currentStep: number;
  hasStarted: boolean;
  onStartOrResume: () => void;
  onClose: () => void;
  onRestart: () => void;
  onSelectStep: (stepNumber: number) => void;
  onOpenReport: () => void;
}

const STATUS_LABEL_MAP: Record<ProcedureStatus, string> = {
  concluido: 'Concluído',
  validado: 'Validado',
  identificado: 'Identificado',
  preparacao: 'Preparação',
  inconclusivo: 'Inconclusivo',
};

export function InteractiveTerminal({
  isOpen,
  currentStep,
  hasStarted,
  onStartOrResume,
  onClose,
  onRestart,
  onSelectStep,
  onOpenReport,
}: InteractiveTerminalProps) {
  const [showIndex, setShowIndex] = useState(false);
  const [selectedEvidence, setSelectedEvidence] = useState<EvidenceRecord | null>(null);

  const totalSteps = DIAGNOSTIC_STAGES.length;
  const stage =
    DIAGNOSTIC_STAGES.find((s) => s.stepNumber === currentStep) ??
    DIAGNOSTIC_STAGES[0];
  const progressPct = Math.round((stage.stepNumber / totalSteps) * 100);

  // Reset selected evidence modal when changing steps
  useEffect(() => {
    setSelectedEvidence(null);
  }, [currentStep]);

  // Keyboard navigation (Left / Right) when interactive box is active
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === 'ArrowRight' && stage.stepNumber < totalSteps) {
        e.preventDefault();
        onSelectStep(stage.stepNumber + 1);
      } else if (e.key === 'ArrowLeft' && stage.stepNumber > 1) {
        e.preventDefault();
        onSelectStep(stage.stepNumber - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, stage.stepNumber, totalSteps, onSelectStep]);

  const handleEvidenceClick = (evidenceId: string) => {
    const found = EVIDENCES.find((item) => item.id === evidenceId) ?? null;
    setSelectedEvidence((prev) => (prev?.id === found?.id ? null : found));
  };

  return (
    <section id="atendimento" className="section-block interactive-section">
      <div className="container">
        <div className="section-header" data-reveal>
          <span className="section-kicker">
            <Terminal size={14} aria-hidden="true" />
            SEÇÃO 04 · EXPERIÊNCIA INTERATIVA DO ATENDIMENTO
          </span>
          <h2 className="section-title">
            Terminal de atendimento e progressão técnica ({CASE_METADATA.levels})
          </h2>
          <p className="section-subtitle">
            Acompanhe o diálogo estruturado entre Mariana e a equipe de suporte,
            com separação explícita entre falas, hipóteses, procedimentos
            executados, evidências sintéticas e decisões técnicas.
          </p>
        </div>

        {!isOpen ? (
          <div className="terminal-launch-card">
            <span className="case-pill">
              {hasStarted
                ? `ATENDIMENTO PAUSADO · ETAPA ${String(stage.stepNumber).padStart(2, '0')} / ${totalSteps}`
                : `PRONTO PARA INICIAR · ${totalSteps} ETAPAS DOCUMENTADAS`}
            </span>
            <h3
              style={{
                margin: 0,
                fontFamily: 'var(--font-display)',
                fontSize: '1.45rem',
              }}
            >
              {hasStarted
                ? 'Retomar simulação interativa do chamado INC-2026-0042'
                : 'Iniciar simulação interativa do chamado INC-2026-0042'}
            </h3>
            <p
              style={{
                margin: 0,
                maxWidth: '620px',
                color: 'var(--text-secondary)',
                fontSize: '0.94rem',
              }}
            >
              Navegue livremente com os controles Anterior, Próximo, Índice ou
              pelas setas do teclado. O estado atual é preservado enquanto você
              explora a página.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center' }}>
              <button
                type="button"
                className="btn-primary"
                onClick={onStartOrResume}
              >
                <Play size={16} aria-hidden="true" />
                {hasStarted ? 'Retomar atendimento' : 'Iniciar atendimento'}
              </button>
              {hasStarted && (
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => {
                    onRestart();
                    onStartOrResume();
                  }}
                >
                  <RotateCcw size={15} aria-hidden="true" />
                  Reiniciar do início
                </button>
              )}
            </div>
            <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              Representação conceitual da interface fiel ao desenvolvimento e relatório técnico INC-2026-0042 (simulação com dados fictícios).
            </p>
          </div>
        ) : (
          <div
            className="terminal-shell"
            role="region"
            aria-label="Interface interativa de atendimento técnico"
          >
            {/* Top Bar */}
            <div className="terminal-topbar">
              <div className="terminal-status-group">
                <span className="telemetry-status">
                  <span className="pulse-dot" aria-hidden="true" />
                  ATENDIMENTO INTERATIVO · EM ANDAMENTO
                </span>
                <span className="stage-counter-pill" aria-live="polite">
                  ETAPA {String(stage.stepNumber).padStart(2, '0')} /{' '}
                  {String(totalSteps).padStart(2, '0')}
                </span>
                <span className="level-badge">{stage.phaseBadge}</span>
                <span
                  className="mono"
                  style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}
                >
                  {progressPct}% concluído
                </span>
              </div>

              <div className="terminal-topbar-actions">
                <button
                  type="button"
                  className="btn-ghost"
                  aria-expanded={showIndex}
                  onClick={() => setShowIndex((v) => !v)}
                >
                  <ListOrdered size={15} aria-hidden="true" />
                  Índice
                </button>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={onRestart}
                  title="Reiniciar atendimento desde a etapa 01"
                >
                  <RotateCcw size={15} aria-hidden="true" />
                  Reiniciar
                </button>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={onClose}
                  title="Fechar experiência interativa e retornar à apresentação"
                >
                  <X size={15} aria-hidden="true" />
                  Fechar
                </button>
              </div>
            </div>

            {/* Progress Line */}
            <div className="progress-track" aria-hidden="true">
              <div
                className="progress-fill"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            {/* Optional Expandable Stage Index */}
            {showIndex && (
              <div className="stage-index-drawer">
                <div className="pane-label">
                  <span>ÍNDICE DE ATENDIMENTO ({totalSteps} ETAPAS)</span>
                  <button
                    type="button"
                    className="btn-ghost"
                    style={{ padding: '4px 8px', fontSize: '0.75rem' }}
                    onClick={() => setShowIndex(false)}
                  >
                    Ocultar
                  </button>
                </div>
                <div className="stage-index-grid">
                  {DIAGNOSTIC_STAGES.map((item) => {
                    const active = item.stepNumber === stage.stepNumber;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        className={`stage-index-item ${active ? 'active' : ''}`}
                        onClick={() => {
                          onSelectStep(item.stepNumber);
                          setShowIndex(false);
                        }}
                      >
                        <span
                          className="mono"
                          style={{
                            fontSize: '0.74rem',
                            color: 'var(--accent)',
                            fontWeight: 600,
                          }}
                        >
                          {String(item.stepNumber).padStart(2, '0')}
                        </span>
                        <span style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                          <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                            {item.shortTitle}
                          </span>
                          <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                            {item.level} · {item.timestamp}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Stage Title Strip */}
            <div className="terminal-meta-strip">
              <div>
                <h3 className="stage-heading">{stage.title}</h3>
              </div>
              <span className="stage-timestamp">
                HORÁRIO SIMULADO: {stage.timestamp} · NÍVEL: {stage.level}
              </span>
            </div>

            {/* Main Dual-Pane Body */}
            <div className="terminal-body-grid" key={stage.id}>
              {/* Left: Structured Dialogue & Handoff */}
              <div className="dialogue-pane">
                <div className="pane-label">
                  <span>DIÁLOGO & COMUNICAÇÃO DO ATENDIMENTO</span>
                  <span>{stage.messages.length} registro(s)</span>
                </div>

                <div className="messages-stack">
                  {stage.messages.map((msg) => {
                    const isUser = msg.roleTag === 'USUÁRIA';
                    return (
                      <article
                        key={msg.id}
                        className={`message-card ${isUser ? 'role-user' : 'role-support'}`}
                      >
                        <div className="message-header">
                          <span className="sender-name">
                            {msg.sender}
                            <span
                              className={`role-chip ${!isUser ? 'accent' : ''}`}
                            >
                              {msg.roleTag}
                            </span>
                          </span>
                          <span className="msg-meta">
                            {msg.timestamp}
                            {msg.channel ? ` · ${msg.channel}` : ''}
                          </span>
                        </div>
                        <p className="message-text">{msg.content}</p>
                        {msg.isExactDocumentQuote && (
                          <span className="quote-badge">
                            ✓ Comunicação formal literal registrada no relatório (Seção 5)
                          </span>
                        )}
                      </article>
                    );
                  })}
                </div>

                {stage.handoffInfo && (
                  <div className="handoff-box">
                    <div className="handoff-title">
                      Registro de Handoff · {stage.handoffInfo.from} → {stage.handoffInfo.to}
                    </div>
                    <p style={{ margin: 0, color: 'var(--text-primary)' }}>
                      <strong>Motivo:</strong> {stage.handoffInfo.reason}
                    </p>
                    <ul className="handoff-list">
                      {stage.handoffInfo.preservedItems.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {stage.technicalNotes.length > 0 && (
                  <div
                    style={{
                      marginTop: 'auto',
                      paddingTop: '10px',
                      borderTop: '1px solid var(--border-subtle)',
                    }}
                  >
                    <div className="pane-label" style={{ marginBottom: '6px' }}>
                      <span>OBSERVAÇÕES TÉCNICAS DA ETAPA</span>
                    </div>
                    <ul className="notes-list">
                      {stage.technicalNotes.map((note) => (
                        <li key={note}>{note}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Right: Technical Reasoning, Procedures & Evidence */}
              <div className="reasoning-pane">
                <div className="pane-label">
                  <span>RACIOCÍNIO TÉCNICO (HIPÓTESE → TESTE → DECISÃO)</span>
                </div>

                <div className="reasoning-grid">
                  <div className="reasoning-block">
                    <div className="reasoning-label">Hipótese avaliada</div>
                    <p className="reasoning-text">{stage.hypothesis}</p>
                  </div>
                  <div className="reasoning-block">
                    <div className="reasoning-label">Procedimento / Teste</div>
                    <p className="reasoning-text">{stage.testPerformed}</p>
                  </div>
                  <div className="reasoning-block">
                    <div className="reasoning-label">Resultado observado</div>
                    <p className="reasoning-text">{stage.observedResult}</p>
                  </div>
                  <div className="reasoning-block">
                    <div className="reasoning-label">Decisão técnica</div>
                    <p className="reasoning-text" style={{ color: 'var(--text-primary)' }}>
                      {stage.technicalDecision}
                    </p>
                  </div>
                </div>

                <div>
                  <div className="pane-label" style={{ marginBottom: '8px' }}>
                    <span>
                      <ClipboardList
                        size={12}
                        style={{ verticalAlign: 'middle', marginRight: '5px' }}
                        aria-hidden="true"
                      />
                      AÇÕES E ESTADO DOS PROCEDIMENTOS
                    </span>
                  </div>
                  <div className="procedures-list">
                    {stage.procedures.map((proc) => (
                      <div key={proc.id} className="procedure-item">
                        <div className="procedure-top">
                          <span className="procedure-name">{proc.label}</span>
                          <span className={`status-pill status-${proc.status}`}>
                            {STATUS_LABEL_MAP[proc.status]}
                          </span>
                        </div>
                        <p className="procedure-detail">{proc.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="pane-label" style={{ marginBottom: '8px' }}>
                    <span>
                      <FileSearch
                        size={12}
                        style={{ verticalAlign: 'middle', marginRight: '5px' }}
                        aria-hidden="true"
                      />
                      EVIDÊNCIAS SINTÉTICAS VINCULADAS (CLIQUE PARA INSPECIONAR)
                    </span>
                  </div>
                  <div className="evidence-pills">
                    {stage.evidenceIds.map((evId) => (
                      <button
                        key={evId}
                        type="button"
                        className="evidence-btn"
                        aria-pressed={selectedEvidence?.id === evId}
                        onClick={() => handleEvidenceClick(evId)}
                      >
                        {evId}
                      </button>
                    ))}
                  </div>

                  {selectedEvidence && (
                    <div
                      className="reasoning-block"
                      style={{
                        marginTop: '10px',
                        borderColor: 'var(--accent-border)',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '8px',
                          marginBottom: '4px',
                        }}
                      >
                        <span className="reasoning-label" style={{ marginBottom: 0 }}>
                          {selectedEvidence.id} — {selectedEvidence.title}
                        </span>
                        <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                          {selectedEvidence.timestamp}
                        </span>
                      </div>
                      <p className="reasoning-text" style={{ marginBottom: '6px' }}>
                        {selectedEvidence.description}
                      </p>
                      <p className="reasoning-text" style={{ color: 'var(--text-primary)' }}>
                        <strong>Decisão:</strong> {selectedEvidence.resultOrDecision}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Footer Controls */}
            <div className="terminal-footer">
              <div className="terminal-footer-left">
                <button
                  type="button"
                  className="btn-ghost"
                  disabled={stage.stepNumber <= 1}
                  onClick={() => onSelectStep(stage.stepNumber - 1)}
                >
                  <ArrowLeft size={15} aria-hidden="true" />
                  Anterior
                </button>
                <span
                  className="mono"
                  style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}
                >
                  Teclado: ← / →
                </span>
              </div>

              <div className="terminal-footer-right">
                {stage.stepNumber < totalSteps ? (
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => onSelectStep(stage.stepNumber + 1)}
                  >
                    Próxima etapa
                    <ArrowRight size={15} aria-hidden="true" />
                  </button>
                ) : (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={onRestart}
                    >
                      <RotateCcw size={15} aria-hidden="true" />
                      Reiniciar atendimento
                    </button>
                    <button
                      type="button"
                      className="btn-primary"
                      onClick={onOpenReport}
                    >
                      <CheckCircle2 size={15} aria-hidden="true" />
                      Visualizar relatório técnico
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
