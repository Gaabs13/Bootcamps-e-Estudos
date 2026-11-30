import { QuizLevel, QuizOption, QuizQuestion } from '../data/quizTypes';

export const QUIZ_ATTEMPT_SIZE = 10;

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Embaralha as alternativas de uma questão preservando seu id original ('a' | 'b' | 'c' | 'd')
 * para que o gabarito e o feedback de erro continuem exatos.
 */
export function shuffleQuestionOptions(question: QuizQuestion): QuizQuestion {
  return {
    ...question,
    options: shuffleArray<QuizOption>(question.options),
  };
}

/**
 * Sorteia 10 questões distintas do banco de 50 perguntas, priorizando questões ainda não vistas
 * nas tentativas recentes e garantindo diversidade de níveis (N0 a N3) quando possível.
 */
export function drawQuizAttempt(
  bank: QuizQuestion[],
  seenQuestionIds: string[],
  count: number = QUIZ_ATTEMPT_SIZE
): { selected: QuizQuestion[]; updatedSeenIds: string[] } {
  const seenSet = new Set(seenQuestionIds);
  let unseen = bank.filter((q) => !seenSet.has(q.id));

  // Se restarem menos que `count` não vistas, completa com outras do banco e reinicia ciclo
  let pool: QuizQuestion[] = [];
  let resetCycle = false;

  if (unseen.length >= count) {
    pool = unseen;
  } else {
    resetCycle = true;
    const remainderNeeded = count - unseen.length;
    const seenPool = shuffleArray(bank.filter((q) => seenSet.has(q.id))).slice(
      0,
      remainderNeeded
    );
    pool = [...unseen, ...seenPool];
  }

  // Tenta garantir ao menos uma questão de cada nível (N0, N1, N2, N3) quando há disponibilidade
  const levels: QuizLevel[] = ['N0', 'N1', 'N2', 'N3'];
  const picked: QuizQuestion[] = [];
  const pickedIds = new Set<string>();

  for (const lvl of levels) {
    const candidates = shuffleArray(pool.filter((q) => q.level === lvl && !pickedIds.has(q.id)));
    if (candidates.length > 0 && picked.length < count) {
      picked.push(candidates[0]);
      pickedIds.add(candidates[0].id);
    }
  }

  const remaining = shuffleArray(pool.filter((q) => !pickedIds.has(q.id)));
  for (const q of remaining) {
    if (picked.length >= count) break;
    picked.push(q);
    pickedIds.add(q.id);
  }

  const finalSelection = shuffleArray(picked).map(shuffleQuestionOptions);
  const nextSeen = resetCycle
    ? finalSelection.map((q) => q.id)
    : Array.from(new Set([...seenQuestionIds, ...finalSelection.map((q) => q.id)]));

  return {
    selected: finalSelection,
    updatedSeenIds: nextSeen,
  };
}
