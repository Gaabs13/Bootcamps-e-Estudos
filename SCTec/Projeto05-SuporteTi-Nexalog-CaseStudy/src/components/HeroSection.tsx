import { ArrowRight, FileText, Terminal } from 'lucide-react';
import { CASE_METADATA } from '../data/caseData';

interface HeroSectionProps {
  onExploreClick: () => void;
  onOpenReport: () => void;
}

export function HeroSection({ onExploreClick, onOpenReport }: HeroSectionProps) {
  return (
    <section id="hero" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          <div data-reveal>
            <div className="hero-meta-row">
              <span className="hero-tag accent">
                {CASE_METADATA.brand} / CASE STUDY
              </span>
              <span className="hero-tag">
                {CASE_METADATA.companyShort.toUpperCase()} · {CASE_METADATA.caseId}
              </span>
              <span className="hero-tag">{CASE_METADATA.levels}</span>
            </div>

            <h1 className="hero-title">
              Case demonstrativo por{' '}
              <span className="accent-word">{CASE_METADATA.brand}</span>
            </h1>

            <p className="hero-lead">
              Simulação estruturada do atendimento técnico do chamado{' '}
              <strong className="mono">{CASE_METADATA.caseId}</strong> na{' '}
              <strong>{CASE_METADATA.company}</strong> — demonstrando como o
              suporte evolui da identificação inicial do alerta até a inspeção
              multicamada, validação funcional e documentação técnica.
            </p>

            <div className="hero-guide-note">
              <strong>Como navegar:</strong> utilize a experiência interativa
              abaixo para avançar etapa por etapa pelo diálogo entre a usuária e
              a equipe técnica (N0 → N1 → N2), consultar o índice a qualquer
              momento ou abrir o relatório técnico completo com os 14 tópicos do
              documento.
            </div>

            <div className="hero-actions">
              <button
                type="button"
                className="btn-primary"
                onClick={onExploreClick}
              >
                <Terminal size={17} aria-hidden="true" />
                Explorar atendimento
                <ArrowRight size={16} aria-hidden="true" />
              </button>

              <button
                type="button"
                className="btn-secondary"
                onClick={onOpenReport}
              >
                <FileText size={17} aria-hidden="true" />
                Visualizar relatório técnico
              </button>
            </div>
          </div>

          <aside
            className="hero-telemetry-card"
            data-reveal
            aria-label="Ficha técnica do incidente"
          >
            <div className="telemetry-header">
              <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                FICHA DO INCIDENTE
              </span>
              <span className="telemetry-status">
                <span className="pulse-dot" aria-hidden="true" />
                {CASE_METADATA.status.toUpperCase()}
              </span>
            </div>

            <div className="telemetry-list">
              <div className="telemetry-row">
                <span className="telemetry-key">CHAMADO</span>
                <span className="telemetry-val mono">{CASE_METADATA.caseId}</span>
              </div>
              <div className="telemetry-row">
                <span className="telemetry-key">ORGANIZAÇÃO</span>
                <span className="telemetry-val">{CASE_METADATA.companyShort}</span>
              </div>
              <div className="telemetry-row">
                <span className="telemetry-key">SOLICITANTE</span>
                <span className="telemetry-val">Mariana · Administração</span>
              </div>
              <div className="telemetry-row">
                <span className="telemetry-key">ATIVO / LOCAL</span>
                <span className="telemetry-val mono">
                  {CASE_METADATA.assetId} · Sala 02
                </span>
              </div>
              <div className="telemetry-row">
                <span className="telemetry-key">DATA / FLUXO</span>
                <span className="telemetry-val mono">
                  {CASE_METADATA.date} · {CASE_METADATA.levels}
                </span>
              </div>
              <div className="telemetry-row">
                <span className="telemetry-key">PRIORIDADE</span>
                <span className="telemetry-val">P2 — Alta (ilustrativa)</span>
              </div>
              <div className="telemetry-row">
                <span className="telemetry-key">PROCEDIMENTO</span>
                <span className="telemetry-val mono">{CASE_METADATA.popCode}</span>
              </div>
            </div>

            <div className="simulation-disclaimer">
              {CASE_METADATA.simulationNotice}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
