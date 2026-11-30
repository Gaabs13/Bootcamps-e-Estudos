import { Compass } from 'lucide-react';
import { CASE_METADATA, CASE_SUMMARY_CARDS, DIAGNOSTIC_STAGES } from '../data/caseData';

interface SummarySectionProps {
  onJumpToStage: (stepNumber: number) => void;
}

const JOURNEY_MILESTONES = [
  { num: '01–02', label: 'Abertura e Coleta N0', step: 1 },
  { num: '03', label: 'Triagem N1 → N2', step: 3 },
  { num: '04–05', label: 'Inspeção Física e SO', step: 4 },
  { num: '06–07', label: 'Fila, Cartucho e Papel', step: 6 },
  { num: '08–10', label: 'IP de Rede e Driver', step: 8 },
  { num: '11–12', label: 'Validação e Encerramento', step: 11 },
];

export function SummarySection({ onJumpToStage }: SummarySectionProps) {
  return (
    <section id="resumo" className="section-block">
      <div className="container">
        <div className="section-header" data-reveal>
          <span className="section-kicker">
            <Compass size={14} aria-hidden="true" />
            SEÇÃO 03 · RESUMO DO CASE
          </span>
          <h2 className="section-title">
            Contexto operacional do chamado {CASE_METADATA.caseId}
          </h2>
          <p className="section-subtitle">
            Síntese objetiva do cenário apresentado pela usuária Mariana no
            Departamento Administrativo da {CASE_METADATA.company}, preservando a
            progressão investigativa sem antecipar prematuramente a conclusão.
          </p>
        </div>

        <div className="summary-grid">
          {CASE_SUMMARY_CARDS.map((card) => (
            <article key={card.key} className="summary-item" data-reveal>
              <div className="summary-card-heading">
                <span className="summary-label">{card.label}</span>
                <h3 className="summary-value" style={{ margin: 0 }}>
                  {card.value}
                </h3>
              </div>
              <p className="summary-detail">{card.detail}</p>
            </article>
          ))}
        </div>

        <div className="journey-strip" data-reveal>
          <div className="journey-strip-header">
            <div>
              <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--accent)' }}>
                MAPA DA JORNADA ({DIAGNOSTIC_STAGES.length} ETAPAS DOCUMENTADAS)
              </span>
              <p style={{ margin: '2px 0 0', fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                Selecione um marco para ir diretamente ao ponto correspondente no atendimento interativo.
              </p>
            </div>
            <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              09:00 → 11:50
            </span>
          </div>

          <div className="journey-steps">
            {JOURNEY_MILESTONES.map((item) => (
              <button
                key={item.num}
                type="button"
                className="journey-step-btn"
                onClick={() => onJumpToStage(item.step)}
              >
                <span className="journey-step-num">ETAPAS {item.num}</span>
                <span style={{ fontSize: '0.84rem', fontWeight: 500 }}>{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
