import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  HelpCircle,
  RefreshCw,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { QUIZ_QUESTION_BANK } from '../data/quizQuestions';
import type {
  OptionId,
  QuizAttemptAnswer,
  QuizDomain,
  QuizLevel,
  QuizQuestion,
} from '../data/quizTypes';
import { drawQuizAttempt, QUIZ_ATTEMPT_SIZE } from '../utils/quizEngine';

type QuizPhase = 'intro' | 'active' | 'summary';

interface QuizSectionProps {
  onReturnToCase: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export function QuizSection({ onReturnToCase }: QuizSectionProps) {
  const [phase, setPhase] = useState<QuizPhase>('intro');
  const [attemptCount, setAttemptCount] = useState(0);
  const [seenIds, setSeenIds] = useState<string[]>([]);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<OptionId | null>(null);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [answers, setAnswers] = useState<QuizAttemptAnswer[]>([]);

  const startNewAttempt = () => {
    const { selected, updatedSeenIds } = drawQuizAttempt(
      QUIZ_QUESTION_BANK,
      seenIds,
      QUIZ_ATTEMPT_SIZE
    );
    setQuestions(selected);
    setSeenIds(updatedSeenIds);
    setAttemptCount((c) => c + 1);
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsConfirmed(false);
    setAnswers([]);
    setPhase('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentQuestion = questions[currentIndex];
  const correctCount = answers.filter((a) => a.isCorrect).length;

  const handleConfirm = () => {
    if (!currentQuestion || !selectedOption || isConfirmed) return;
    const isCorrect = selectedOption === currentQuestion.correctOptionId;
    setAnswers((prev) => [
      ...prev,
      {
        questionId: currentQuestion.id,
        selectedOptionId: selectedOption,
        isCorrect,
      },
    ]);
    setIsConfirmed(true);
  };

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((i) => i + 1);
      setSelectedOption(null);
      setIsConfirmed(false);
    } else {
      setPhase('summary');
    }
  };

  const breakdownByLevel = useMemo(() => {
    const levels: QuizLevel[] = ['N0', 'N1', 'N2', 'N3'];
    return levels
      .map((lvl) => {
        const qs = questions.filter((q) => q.level === lvl);
        const hits = qs.filter((q) =>
          answers.find((a) => a.questionId === q.id && a.isCorrect)
        ).length;
        return { level: lvl, total: qs.length, hits };
      })
      .filter((item) => item.total > 0);
  }, [questions, answers]);

  const breakdownByDomain = useMemo(() => {
    const domains: QuizDomain[] = [
      'Atendimento Remoto',
      'Atendimento Presencial',
      'Troca de Periféricos',
      'Desenvolvimento Front-end',
      'Escalonamento & Governança',
    ];
    return domains
      .map((dom) => {
        const qs = questions.filter((q) => q.domain === dom);
        const hits = qs.filter((q) =>
          answers.find((a) => a.questionId === q.id && a.isCorrect)
        ).length;
        return { domain: dom, total: qs.length, hits };
      })
      .filter((item) => item.total > 0);
  }, [questions, answers]);

  const selectedOptObj =
    currentQuestion && selectedOption
      ? currentQuestion.options.find((o) => o.id === selectedOption)
      : undefined;

  const isCurrentCorrect =
    isConfirmed &&
    currentQuestion &&
    selectedOption === currentQuestion.correctOptionId;

  return (
    <section id="quiz" className="section-block">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">
            <HelpCircle size={14} aria-hidden="true" />
            SEÇÃO 06 · QUIZ TÉCNICO (N0 AO N3)
          </span>
          <h2 className="section-title">
            Avaliação prática de suporte técnico e front-end
          </h2>
          <p className="section-subtitle">
            Questionário de escolha única sorteado dinamicamente a partir de um
            banco oficial com {QUIZ_QUESTION_BANK.length} questões sobre
            atendimento remoto, atendimento presencial, troca de periféricos,
            demandas de desenvolvimento front-end e governança N0 → N3.
          </p>
        </div>

        {phase === 'intro' && (
          <div className="terminal-launch-card">
            <span className="case-pill">
              BANCO COM {QUIZ_QUESTION_BANK.length} QUESTÕES · {QUIZ_ATTEMPT_SIZE} POR TENTATIVA
            </span>
            <h3
              style={{
                margin: 0,
                fontFamily: 'var(--font-display)',
                fontSize: '1.45rem',
              }}
            >
              Testar conhecimentos em suporte N0 → N3
            </h3>
            <p
              style={{
                margin: 0,
                maxWidth: '660px',
                color: 'var(--text-secondary)',
                fontSize: '0.94rem',
              }}
            >
              A cada tentativa são sorteadas {QUIZ_ATTEMPT_SIZE} novas perguntas
              cobrindo coleta N0, triagem remota N1, inspeção presencial e troca
              de periféricos N2, além de escalonamento N3 e demandas de
              desenvolvimento front-end — com feedback imediato de acertos e
              erros.
            </p>

            <div className="quiz-rules">
              <strong>Regras básicas</strong>
              <ul>
                <li>São apresentadas 10 questões, uma por vez.</li>
                <li>Escolha uma única alternativa e confirme sua resposta.</li>
                <li>Você verá o feedback e a fundamentação antes de avançar.</li>
                <li>Ao final, poderá revisar o desempenho e as respostas.</li>
              </ul>
            </div>

            <div className="quiz-domains-preview">
              <span className="hero-tag">Atendimento Remoto</span>
              <span className="hero-tag">Atendimento Presencial</span>
              <span className="hero-tag">Troca de Periféricos</span>
              <span className="hero-tag">Desenvolvimento Front-end</span>
              <span className="hero-tag">Escalonamento N0 → N3</span>
            </div>

            <div className="quiz-intro-actions">
              <button
                type="button"
                className="btn-secondary"
                onClick={onReturnToCase}
              >
                Voltar ao case
              </button>
              <button
                type="button"
                className="btn-primary"
                onClick={startNewAttempt}
              >
                Iniciar quiz ({QUIZ_ATTEMPT_SIZE} questões)
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {phase === 'active' && currentQuestion && (
          <div
            className="terminal-shell"
            role="region"
            aria-label="Quiz técnico de suporte N0 a N3"
          >
            <div className="terminal-topbar">
              <div className="terminal-status-group">
                <span className="stage-counter-pill" aria-live="polite">
                  QUESTÃO {String(currentIndex + 1).padStart(2, '0')} /{' '}
                  {String(questions.length).padStart(2, '0')}
                </span>
                <span className="level-badge">NÍVEL {currentQuestion.level}</span>
                <span className="hero-tag accent">{currentQuestion.domain}</span>
                <span
                  className="mono"
                  style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}
                >
                  Tentativa #{attemptCount} · Acertos: {correctCount}
                </span>
              </div>
            </div>

            <div className="progress-track" aria-hidden="true">
              <div
                className="progress-fill"
                style={{
                  width: `${Math.round(((currentIndex + (isConfirmed ? 1 : 0)) / questions.length) * 100)}%`,
                }}
              />
            </div>

            <div className="quiz-body">
              <div className="quiz-meta-ref">
                <span className="mono" style={{ color: 'var(--accent)', fontSize: '0.74rem' }}>
                  [{currentQuestion.id}] REFERÊNCIA: {currentQuestion.sourceRef}
                </span>
              </div>

              <h3 className="quiz-question-title">{currentQuestion.question}</h3>

              <div className="quiz-options-list" role="radiogroup" aria-label="Alternativas da questão">
                {currentQuestion.options.map((opt, idx) => {
                  const isSelected = selectedOption === opt.id;
                  const isCorrectOpt = opt.id === currentQuestion.correctOptionId;

                  let stateClass = '';
                  if (isConfirmed) {
                    if (isCorrectOpt) {
                      stateClass = 'is-correct';
                    } else if (isSelected && !isCorrectOpt) {
                      stateClass = 'is-wrong';
                    }
                  } else if (isSelected) {
                    stateClass = 'is-selected';
                  }

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      disabled={isConfirmed}
                      className={`quiz-option-btn ${stateClass}`}
                      onClick={() => setSelectedOption(opt.id)}
                    >
                      <span className="quiz-option-radio" aria-hidden="true" />
                      <span className="quiz-option-letter">
                        {OPTION_LETTERS[idx]}
                      </span>
                      <span className="quiz-option-text">{opt.text}</span>
                    </button>
                  );
                })}
              </div>

              {isConfirmed && (
                <div
                  className={`quiz-feedback-box ${isCurrentCorrect ? 'correct' : 'wrong'}`}
                  aria-live="polite"
                >
                  <div className="quiz-feedback-header">
                    {isCurrentCorrect ? (
                      <>
                        <CheckCircle2 size={18} style={{ color: 'var(--accent)' }} aria-hidden="true" />
                        <span style={{ color: 'var(--accent)', fontWeight: 600 }}>
                          Resposta correta
                        </span>
                      </>
                    ) : (
                      <>
                        <XCircle size={18} style={{ color: 'var(--alert-red)' }} aria-hidden="true" />
                        <span style={{ color: 'var(--alert-red)', fontWeight: 600 }}>
                          Resposta incorreta
                        </span>
                      </>
                    )}
                  </div>

                  {!isCurrentCorrect && selectedOptObj?.errorReason && (
                    <p style={{ margin: '6px 0 8px', color: '#ffd0d5', fontSize: '0.88rem' }}>
                      {selectedOptObj.errorReason}
                    </p>
                  )}

                  <p style={{ margin: 0, color: 'var(--text-primary)', fontSize: '0.9rem' }}>
                    <strong>Fundamentação oficial:</strong>{' '}
                    {currentQuestion.correctExplanation}
                  </p>
                </div>
              )}
            </div>

            <div className="terminal-footer">
              <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                Escolha única · Banco de {QUIZ_QUESTION_BANK.length} questões
              </span>

              {!isConfirmed ? (
                <button
                  type="button"
                  className="btn-primary"
                  disabled={!selectedOption}
                  onClick={handleConfirm}
                  style={{ opacity: selectedOption ? 1 : 0.45 }}
                >
                  Confirmar resposta
                </button>
              ) : (
                <button
                  type="button"
                  className="btn-primary"
                  onClick={handleNext}
                >
                  {currentIndex + 1 < questions.length
                    ? 'Próxima questão'
                    : 'Ver resultado final'}
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        )}

        {phase === 'summary' && (
          <div className="terminal-shell">
            <div className="terminal-topbar">
              <div className="terminal-status-group">
                <Award size={18} style={{ color: 'var(--accent)' }} aria-hidden="true" />
                <span className="stage-counter-pill">
                  RESULTADO · TENTATIVA #{attemptCount}
                </span>
                <span className="mono" style={{ fontSize: '0.82rem', color: 'var(--text-primary)' }}>
                  {correctCount} / {questions.length} acertos (
                  {Math.round((correctCount / questions.length) * 100)}%)
                </span>
              </div>

            </div>

            <div className="quiz-summary-grid">
              <div className="reasoning-block">
                <div className="reasoning-label">Desempenho por nível (N0–N3)</div>
                <div style={{ display: 'grid', gap: '8px', marginTop: '8px' }}>
                  {breakdownByLevel.map((b) => (
                    <div key={b.level} className="telemetry-row">
                      <span className="mono" style={{ color: 'var(--accent)' }}>
                        {b.level}
                      </span>
                      <span className="mono">
                        {b.hits} / {b.total}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="reasoning-block">
                <div className="reasoning-label">Desempenho por área temática</div>
                <div style={{ display: 'grid', gap: '8px', marginTop: '8px' }}>
                  {breakdownByDomain.map((b) => (
                    <div key={b.domain} className="telemetry-row">
                      <span style={{ color: 'var(--text-secondary)' }}>{b.domain}</span>
                      <span className="mono">
                        {b.hits} / {b.total}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ padding: '0 22px 22px' }}>
              <div className="pane-label" style={{ marginBottom: '10px' }}>
                <span>
                  <ShieldCheck size={13} style={{ verticalAlign: 'middle', marginRight: '5px' }} aria-hidden="true" />
                  REVISÃO DAS {questions.length} QUESTÕES DESTA TENTATIVA
                </span>
              </div>
              <div className="quiz-review-list">
                {questions.map((q, idx) => {
                  const ans = answers.find((a) => a.questionId === q.id);
                  const chosen = q.options.find((o) => o.id === ans?.selectedOptionId);
                  const correct = q.options.find((o) => o.id === q.correctOptionId);
                  return (
                    <article
                      key={q.id}
                      className={`quiz-review-item ${ans?.isCorrect ? 'ok' : 'err'}`}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap', marginBottom: '4px' }}>
                        <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--accent)' }}>
                          #{String(idx + 1).padStart(2, '0')} · [{q.id}] · {q.level} · {q.domain}
                        </span>
                        <span className={`status-pill ${ans?.isCorrect ? 'status-validado' : 'status-inconclusivo'}`}>
                          {ans?.isCorrect ? 'Correta' : 'Incorreta'}
                        </span>
                      </div>
                      <p style={{ margin: '0 0 6px', fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                        {q.question}
                      </p>
                      {!ans?.isCorrect && chosen && (
                        <p style={{ margin: '0 0 4px', fontSize: '0.83rem', color: '#ff9ea7' }}>
                          <strong>Sua resposta:</strong> {chosen.text}
                        </p>
                      )}
                      {correct && (
                        <p style={{ margin: '0 0 4px', fontSize: '0.83rem', color: 'var(--accent)' }}>
                          <strong>Gabarito:</strong> {correct.text}
                        </p>
                      )}
                      <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                        {q.correctExplanation}
                      </p>
                    </article>
                  );
                })}
              </div>
            </div>

            <div className="quiz-final-actions">
              <button
                type="button"
                className="btn-secondary"
                onClick={onReturnToCase}
              >
                Voltar ao case
              </button>
              <button
                type="button"
                className="btn-primary"
                onClick={startNewAttempt}
              >
                <RefreshCw size={15} aria-hidden="true" />
                Sortear novas 10
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
