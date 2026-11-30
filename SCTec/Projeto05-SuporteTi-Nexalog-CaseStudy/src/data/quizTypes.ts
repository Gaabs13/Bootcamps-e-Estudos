export type QuizLevel = 'N0' | 'N1' | 'N2' | 'N3';

export type QuizDomain =
  | 'Atendimento Remoto'
  | 'Atendimento Presencial'
  | 'Troca de Periféricos'
  | 'Desenvolvimento Front-end'
  | 'Escalonamento & Governança';

export type OptionId = 'a' | 'b' | 'c' | 'd';

export interface QuizOption {
  id: OptionId;
  text: string;
  /** Explicação específica do erro quando esta alternativa está incorreta. */
  errorReason?: string;
}

export interface QuizQuestion {
  id: string;
  level: QuizLevel;
  domain: QuizDomain;
  sourceRef: string;
  question: string;
  options: QuizOption[];
  correctOptionId: OptionId;
  correctExplanation: string;
}

export interface QuizAttemptAnswer {
  questionId: string;
  selectedOptionId: OptionId;
  isCorrect: boolean;
}
