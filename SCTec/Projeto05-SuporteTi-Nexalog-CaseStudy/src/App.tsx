import { useCallback, useEffect, useState } from 'react';
import { FileText } from 'lucide-react';
import { CASE_METADATA, type GlobalNavItem } from './data/caseData';
import VagalampadaLogo from './assets/Vagalampada.png';
import { HeroSection } from './components/HeroSection';
import { SummarySection } from './components/SummarySection';
import { InteractiveTerminal } from './components/InteractiveTerminal';
import { ReportSection } from './components/ReportSection';
import { TechnicalReportView } from './components/TechnicalReportView';
import { VideoSection } from './components/VideoSection';
import { GlobalIndex } from './components/GlobalIndex';
import { QuizSection } from './components/QuizSection';

export function App() {
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [isReportOpen, setIsReportOpen] = useState(false);
  const [isQuizOpen, setIsQuizOpen] = useState(false);

  useEffect(() => {
    const revealElements = document.querySelectorAll<HTMLElement>('[data-reveal]');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealElements.forEach((element) => element.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
    );

    revealElements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const scrollToElement = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleStartOrResume = useCallback(() => {
    setHasStarted(true);
    setIsTerminalOpen(true);
    setTimeout(() => scrollToElement('atendimento'), 40);
  }, [scrollToElement]);

  const handleCloseTerminal = useCallback(() => {
    setIsTerminalOpen(false);
    scrollToElement('hero');
  }, [scrollToElement]);

  const handleRestartTerminal = useCallback(() => {
    setCurrentStep(1);
    setHasStarted(true);
  }, []);

  const handleJumpToStage = useCallback(
    (stepNumber: number) => {
      setCurrentStep(stepNumber);
      setHasStarted(true);
      setIsTerminalOpen(true);
      setTimeout(() => scrollToElement('atendimento'), 40);
    },
    [scrollToElement]
  );

  const handleGlobalNavigate = useCallback(
    (item: GlobalNavItem) => {
      if (item.targetSection === 'relatorio') {
        scrollToElement('relatorio');
        return;
      }
      if (item.targetSection === 'atendimento') {
        setHasStarted(true);
        setIsTerminalOpen(true);
        if (item.stageStep) {
          setCurrentStep(item.stageStep);
        }
        setTimeout(() => scrollToElement('atendimento'), 40);
        return;
      }
      scrollToElement(item.targetSection);
    },
    [scrollToElement]
  );

  const handleOpenQuiz = () => {
    setIsQuizOpen(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReturnToCase = () => {
    setIsQuizOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isQuizOpen) {
    return (
      <div className="page-shell quiz-page">
        <main>
          <QuizSection onReturnToCase={handleReturnToCase} />
        </main>
      </div>
    );
  }

  return (
    <div className="page-shell">
      {/* Top Sticky Bar */}
      <header className="top-bar no-print">
        <div className="container top-bar-inner">
          <div className="brand-lockup">
            <a href="#hero" className="brand-mark">
              <img src={VagalampadaLogo} alt="" className="brand-logo" />
              <span className="brand-name">{CASE_METADATA.brand}</span>
            </a>
            <span className="brand-divider">/</span>
            <span className="case-pill">{CASE_METADATA.caseId}</span>
          </div>

          <nav className="top-nav-actions" aria-label="Navegação principal">
            <div className="nav-quick-links">
              <button
                type="button"
                className="nav-link-btn"
                onClick={() => scrollToElement('hero')}
              >
                Apresentação
              </button>
              <button
                type="button"
                className="nav-link-btn"
                onClick={() => scrollToElement('video')}
              >
                Vídeo
              </button>
              <button
                type="button"
                className="nav-link-btn"
                onClick={() => scrollToElement('resumo')}
              >
                Resumo
              </button>
              <button
                type="button"
                className={`nav-link-btn ${isTerminalOpen ? 'active' : ''}`}
                onClick={handleStartOrResume}
              >
                Atendimento
              </button>
            </div>

            <button
              type="button"
              className="btn-ghost"
              onClick={() => setIsReportOpen(true)}
            >
              <FileText size={15} aria-hidden="true" />
              Relatório completo
            </button>
          </nav>
        </div>
      </header>

      {/* Main Landing Content */}
      <main className={isReportOpen ? 'no-print' : undefined}>
        <HeroSection
          onExploreClick={handleStartOrResume}
          onOpenReport={() => setIsReportOpen(true)}
        />

        <VideoSection />

        <SummarySection onJumpToStage={handleJumpToStage} />

        <InteractiveTerminal
          isOpen={isTerminalOpen}
          currentStep={currentStep}
          hasStarted={hasStarted}
          onStartOrResume={handleStartOrResume}
          onClose={handleCloseTerminal}
          onRestart={handleRestartTerminal}
          onSelectStep={(step) => setCurrentStep(step)}
          onOpenReport={() => setIsReportOpen(true)}
        />

        <ReportSection onOpenReport={() => setIsReportOpen(true)} />

        <section className="quiz-cta-section" aria-labelledby="quiz-cta-title">
          <div className="container quiz-cta-content">
            <span className="section-kicker">PRÓXIMO PASSO</span>
            <h2 id="quiz-cta-title" className="section-title">
              Quer testar o que aprendeu?
            </h2>
            <p className="section-subtitle">
              Responda ao quiz técnico sobre o case e confira seu resultado.
            </p>
            <button
              type="button"
              className="quiz-cta-button"
              onClick={handleOpenQuiz}
            >
              Teste Seus Conhecimentos!
            </button>
          </div>
        </section>
      </main>

      <footer className="footer-block no-print">
        <div
          className="container"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: '12px',
          }}
        >
          <span>
            {CASE_METADATA.brand} · Case Demonstrativo {CASE_METADATA.companyShort} ({CASE_METADATA.caseId}) · Autor do documento original: {CASE_METADATA.author}
          </span>
          <span className="mono">{CASE_METADATA.contextLabel}</span>
        </div>
      </footer>

      <GlobalIndex onNavigate={handleGlobalNavigate} />

      {isReportOpen && (
        <TechnicalReportView onClose={() => setIsReportOpen(false)} />
      )}
    </div>
  );
}

export default App;
