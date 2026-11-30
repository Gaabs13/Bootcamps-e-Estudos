import { ArrowRight, FileText, Layers } from 'lucide-react';
import { useState } from 'react';
import { CASE_METADATA, ROOT_CONDITIONS_VS_OPERATIONAL } from '../data/caseData';

interface ReportSectionProps {
  onOpenReport: () => void;
}

export function ReportSection({ onOpenReport }: ReportSectionProps) {
  const [flippedCards, setFlippedCards] = useState<string[]>([]);

  const toggleCard = (conditionIndex: string) => {
    setFlippedCards((current) =>
      current.includes(conditionIndex)
        ? current.filter((index) => index !== conditionIndex)
        : [...current, conditionIndex]
    );
  };

  return (
    <section id="relatorio" className="section-block">
      <div className="container">
        <div className="section-header" data-reveal>
          <span className="section-kicker">
            <Layers size={14} aria-hidden="true" />
            SEÇÃO 05 · DOCUMENTAÇÃO TÉCNICA ESTRUTURADA
          </span>
          <h2 className="section-title">
            Distinção diagnóstica e relatório técnico completo
          </h2>
          <p className="section-subtitle">
            O relatório preserva todos os 14 tópicos estruturais do documento
            original, separando claramente o sintoma inicial das quatro
            condições técnicas investigadas e da condição operacional da fila.
          </p>
        </div>

        <div className="report-cta-panel" data-reveal>
          <div style={{ maxWidth: '640px' }}>
            <span className="case-pill" style={{ display: 'inline-block', marginBottom: '10px' }}>
              14 TÓPICOS ESTRUTURAIS · {CASE_METADATA.popCode} · EVIDÊNCIAS E01–E10 / E04-A
            </span>
            <h3
              style={{
                margin: '0 0 8px',
                fontFamily: 'var(--font-display)',
                fontSize: '1.35rem',
              }}
              data-reveal
            >
              Documentação técnica completa — {CASE_METADATA.caseId}
            </h3>
            <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.93rem' }}>
              Consulte a linha do tempo integral, comunicações de abertura,
              atualização, handoff N1 → N2 e encerramento, matriz consolidada de
              diagnóstico, rastreabilidade de evidências, regras de segurança,
              procedimento operacional padrão ({CASE_METADATA.popCode}) e limitações da
              simulação — com navegação por seções e modo de impressão.
            </p>
          </div>

          <button
            type="button"
            className="btn-primary"
            onClick={onOpenReport}
          >
            <FileText size={17} aria-hidden="true" />
            Visualizar relatório técnico completo
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>

        {/* Highlight of the 4 technical conditions vs initial symptom & operational queue */}
        <div
          style={{
            marginTop: '24px',
            padding: '16px 18px',
            background: 'var(--alert-red-dim)',
            border: '1px solid rgba(255, 92, 108, 0.32)',
            borderRadius: 'var(--radius-md)',
          }}
          data-reveal
        >
          <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--alert-red)', fontWeight: 600 }}>
            SINTOMA INICIAL (NÃO CONCLUSIVO ISOLADAMENTE)
          </span>
          <p style={{ margin: '4px 0 0', fontSize: '0.9rem', color: 'var(--text-primary)' }}>
            <strong>{ROOT_CONDITIONS_VS_OPERATIONAL.initialSymptom.title}:</strong>{' '}
            {ROOT_CONDITIONS_VS_OPERATIONAL.initialSymptom.description}
          </p>
        </div>

        <div className="conditions-grid">
          {ROOT_CONDITIONS_VS_OPERATIONAL.conditions.map((cond) => (
            <button
              type="button"
              key={cond.index}
              className={`condition-card condition-card-flip ${flippedCards.includes(cond.index) ? 'is-flipped' : ''}`}
              data-reveal
              onClick={() => toggleCard(cond.index)}
              aria-label={`${cond.title}. Clique para ${flippedCards.includes(cond.index) ? 'ver o diagnóstico' : 'ver o resumo da solução'}`}
              aria-pressed={flippedCards.includes(cond.index)}
            >
              <span className="condition-card-inner">
                <span className="condition-card-face condition-card-front">
                  <span className="condition-card-heading">
                    <span className="mono">
                      CONDIÇÃO {cond.index} · {cond.layer.toUpperCase()}
                    </span>
                    <span className="condition-evidence">{cond.evidence}</span>
                  </span>
                  <span className="condition-card-content">
                    <h4>{cond.title}</h4>
                    <span className="condition-card-description">{cond.summary}</span>
                  </span>
                  <span className="condition-card-action">Ver solução</span>
                </span>
                <span className="condition-card-face condition-card-back">
                  <span className="condition-back-label">RESUMO DA SOLUÇÃO · {cond.evidence}</span>
                  <h4>{cond.title}</h4>
                  <span className="condition-back-summary">{cond.solution}</span>
                  <span className="condition-card-action">Voltar ao diagnóstico</span>
                </span>
              </span>
            </button>
          ))}
        </div>

        <div className="condition-operational-banner" data-reveal>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '8px',
              marginBottom: '4px',
            }}
          >
            <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--info-blue)', fontWeight: 600 }}>
              CONDIÇÃO OPERACIONAL DECORRENTE · NÃO É CAUSA-RAIZ INDEPENDENTE
            </span>
            <span className="role-chip">{ROOT_CONDITIONS_VS_OPERATIONAL.operationalQueue.evidence}</span>
          </div>
          <p style={{ margin: 0, fontSize: '0.89rem', color: 'var(--text-primary)' }}>
            <strong>{ROOT_CONDITIONS_VS_OPERATIONAL.operationalQueue.title}:</strong>{' '}
            {ROOT_CONDITIONS_VS_OPERATIONAL.operationalQueue.description}
          </p>
        </div>
      </div>
    </section>
  );
}
