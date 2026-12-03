export type QuestionType = 'tf' | 'mcq' | 'fill';

export interface TrueFalseQuestion {
  id: string;
  chapterId: 1 | 2;
  type: 'tf';
  topic: string;
  question: string;
  answer: boolean;
  explanation: string;
}

export interface McqQuestion {
  id: string;
  chapterId: 1 | 2;
  type: 'mcq';
  topic: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface FillBlankQuestion {
  id: string;
  chapterId: 1 | 2;
  type: 'fill';
  topic: string;
  question: string;
  answer: string;
  acceptedAnswers: string[];
  explanation: string;
}

export type QuizQuestion = TrueFalseQuestion | McqQuestion | FillBlankQuestion;

export function normalizeAnswer(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/['"`.,!?;:()\-_/]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function isFillBlankCorrect(q: FillBlankQuestion, userInput: string): boolean {
  const normalized = normalizeAnswer(userInput);
  if (!normalized) return false;
  const targets = [q.answer, ...q.acceptedAnswers].map(normalizeAnswer);
  return targets.includes(normalized);
}
