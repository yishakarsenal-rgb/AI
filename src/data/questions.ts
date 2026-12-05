export type ChapterId = 1 | 2 | 3;
export type QuestionType = 'tf' | 'mcq' | 'fill' | 'calc';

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

export interface CalcQuestion {
  id: string;
  chapterId: ChapterId;
  type: 'calc';
  topic: string;
  question: string;
  context?: string;
  answer: string;
  acceptedAnswers: string[];
  steps?: string[];
  explanation: string;
}

export type QuizQuestion = TrueFalseQuestion | McqQuestion | FillBlankQuestion | CalcQuestion;

export function normalizeAnswer(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/->|=>|→/g, ' ')
    .replace(/['"`.,!?;:()_/[\]]/g, ' ')
    .replace(/-(?!\d)/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function isFillBlankCorrect(
  q: FillBlankQuestion | CalcQuestion,
  userInput: string
): boolean {
  const normalized = normalizeAnswer(userInput);
  if (!normalized) return false;
  const targets = [q.answer, ...q.acceptedAnswers].map(normalizeAnswer);
  return targets.includes(normalized);
}
