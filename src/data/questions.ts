export type ChapterId = 1 | 2 | 3 | 4;

export type QuestionType = 'tf' | 'mcq' | 'fill' | 'workout';

export interface TrueFalseQuestion {
  id: string;
  chapterId: ChapterId;
  type: 'tf';
  topic: string;
  question: string;
  answer: boolean;
  explanation: string;
}

export interface McqQuestion {
  id: string;
  chapterId: ChapterId;
  type: 'mcq';
  topic: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface FillBlankQuestion {
  id: string;
  chapterId: ChapterId;
  type: 'fill';
  topic: string;
  question: string;
  answer: string;
  acceptedAnswers: string[];
  explanation: string;
}

export interface WorkoutQuestion {
  id: string;
  chapterId: ChapterId;
  type: 'workout';
  topic: string;
  question: string;
  promptHint?: string;
  answerLabel: string;
  answer: string;
  acceptedAnswers: string[];
  steps: string[];
  explanation: string;
}

export type QuizQuestion =
  | TrueFalseQuestion
  | McqQuestion
  | FillBlankQuestion
  | WorkoutQuestion;

export function normalizeAnswer(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/['"`.,!?;:_]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function normalizeWorkoutAnswer(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/↔|<=>|<->/g, 'iff')
    .replace(/→|=>|->/g, '->')
    .replace(/¬|~/g, '~')
    .replace(/∧|&/g, '^')
    .replace(/∨|\|/g, 'v')
    .replace(/[{}[\]]/g, '')
    .replace(/[,;]/g, ' ')
    .replace(/\s+/g, '')
    .trim();
}

export function isFillBlankCorrect(q: FillBlankQuestion, userInput: string): boolean {
  const normalized = normalizeAnswer(userInput);
  if (!normalized) return false;
  const targets = [q.answer, ...q.acceptedAnswers].map(normalizeAnswer);
  return targets.includes(normalized);
}

export function isWorkoutCorrect(q: WorkoutQuestion, userInput: string): boolean {
  const rawNorm = normalizeAnswer(userInput);
  const symNorm = normalizeWorkoutAnswer(userInput);
  if (!rawNorm && !symNorm) return false;
  const allTargets = [q.answer, ...q.acceptedAnswers];
  return allTargets.some(
    (t) => normalizeAnswer(t) === rawNorm || normalizeWorkoutAnswer(t) === symNorm
  );
}
