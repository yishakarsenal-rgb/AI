'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { chapters } from '@/data/chapters';
import { ch1Questions } from '@/data/questions-ch1';
import { ch2Questions } from '@/data/questions-ch2';
import {
  FillBlankQuestion,
  isFillBlankCorrect,
  McqQuestion,
  QuizQuestion,
  TrueFalseQuestion,
} from '@/data/questions';
import { Navbar } from './Navbar';
import { ChapterStats, OverviewBanner } from './OverviewBanner';
import { StudyNotes } from './StudyNotes';
import { ChapterQuizState, QuizEngine } from './QuizEngine';

const INITIAL_QUIZ_STATE: ChapterQuizState = {
  answers: {},
  checkedFillIds: {},
  flaggedIds: [],
  mode: 'practice',
  examSubmitted: false,
};

const STORAGE_KEY = 'ai-midterm-prep-v1';

interface StoredProgress {
  theme: 'light' | 'dark';
  reviewedSections: Record<1 | 2, string[]>;
  quizState: Record<1 | 2, ChapterQuizState>;
}

function computeStats(
  questions: QuizQuestion[],
  quiz: ChapterQuizState,
  reviewedCount: number,
  totalSections: number
): ChapterStats {
  let answeredCount = 0;
  let correctCount = 0;

  for (const q of questions) {
    const ans = quiz.answers[q.id];
    const hasAns =
      ans !== undefined && (q.type !== 'fill' || (typeof ans === 'string' && ans.trim().length > 0));
    if (!hasAns) continue;

    answeredCount += 1;
    const revealed =
      quiz.mode === 'exam'
        ? quiz.examSubmitted
        : q.type === 'fill'
        ? Boolean(quiz.checkedFillIds[q.id])
        : true;

    if (revealed) {
      let ok = false;
      if (q.type === 'tf') ok = ans === (q as TrueFalseQuestion).answer;
      else if (q.type === 'mcq') ok = ans === (q as McqQuestion).correctIndex;
      else ok = isFillBlankCorrect(q as FillBlankQuestion, String(ans));
      if (ok) correctCount += 1;
    }
  }

  return {
    reviewedSections: reviewedCount,
    totalSections,
    answeredCount,
    correctCount,
    totalQuestions: questions.length,
  };
}

export function MainApp() {
  const [activeChapter, setActiveChapter] = useState<1 | 2>(1);
  const [activeView, setActiveView] = useState<'notes' | 'quiz'>('notes');
  const [isDark, setIsDark] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  const [reviewedSections, setReviewedSections] = useState<Record<1 | 2, string[]>>({
    1: [],
    2: [],
  });
  const [quizStates, setQuizStates] = useState<Record<1 | 2, ChapterQuizState>>({
    1: { ...INITIAL_QUIZ_STATE },
    2: { ...INITIAL_QUIZ_STATE },
  });

  // Load saved state once on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<StoredProgress>;
        if (parsed.theme === 'dark') {
          setIsDark(true);
          document.documentElement.classList.add('dark');
        } else if (parsed.theme === 'light') {
          setIsDark(false);
          document.documentElement.classList.remove('dark');
        }
        if (parsed.reviewedSections) {
          setReviewedSections({
            1: parsed.reviewedSections[1] ?? [],
            2: parsed.reviewedSections[2] ?? [],
          });
        }
        if (parsed.quizState) {
          setQuizStates({
            1: { ...INITIAL_QUIZ_STATE, ...(parsed.quizState[1] ?? {}) },
            2: { ...INITIAL_QUIZ_STATE, ...(parsed.quizState[2] ?? {}) },
          });
        }
      } else if (
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-color-scheme: dark)').matches
      ) {
        setIsDark(true);
        document.documentElement.classList.add('dark');
      }
    } catch {
      // Ignore corrupted localStorage
    }
    setHydrated(true);
  }, []);

  // Persist to localStorage
  useEffect(() => {
    if (!hydrated) return;
    try {
      const payload: StoredProgress = {
        theme: isDark ? 'dark' : 'light',
        reviewedSections,
        quizState: quizStates,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [hydrated, isDark, reviewedSections, quizStates]);

  const handleToggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      return next;
    });
  };

  const handleToggleReviewed = (sectionId: string) => {
    setReviewedSections((prev) => {
      const list = prev[activeChapter];
      const exists = list.includes(sectionId);
      return {
        ...prev,
        [activeChapter]: exists ? list.filter((id) => id !== sectionId) : [...list, sectionId],
      };
    });
  };

  const handleUpdateQuizState = (
    updater: (prev: ChapterQuizState) => ChapterQuizState
  ) => {
    setQuizStates((prev) => ({
      ...prev,
      [activeChapter]: updater(prev[activeChapter]),
    }));
  };

  const handleResetQuiz = () => {
    setQuizStates((prev) => ({
      ...prev,
      [activeChapter]: { ...INITIAL_QUIZ_STATE },
    }));
  };

  const currentChapter = chapters.find((c) => c.id === activeChapter) ?? chapters[0];
  const currentQuestions = activeChapter === 1 ? ch1Questions : ch2Questions;

  const statsByChapter = useMemo<Record<1 | 2, ChapterStats>>(() => {
    return {
      1: computeStats(
        ch1Questions,
        quizStates[1],
        reviewedSections[1].length,
        chapters[0].sections.length
      ),
      2: computeStats(
        ch2Questions,
        quizStates[2],
        reviewedSections[2].length,
        chapters[1].sections.length
      ),
    };
  }, [quizStates, reviewedSections]);

  const totalAnswered = statsByChapter[1].answeredCount + statsByChapter[2].answeredCount;
  const totalQuestions = statsByChapter[1].totalQuestions + statsByChapter[2].totalQuestions;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        activeChapter={activeChapter}
        onSelectChapter={(ch) => setActiveChapter(ch)}
        activeView={activeView}
        onSelectView={(v) => setActiveView(v)}
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        totalAnswered={totalAnswered}
        totalQuestions={totalQuestions}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <OverviewBanner
          chapters={chapters}
          activeChapter={activeChapter}
          activeView={activeView}
          statsByChapter={statsByChapter}
          onNavigate={(ch, view) => {
            setActiveChapter(ch);
            setActiveView(view);
          }}
        />

        {activeView === 'notes' ? (
          <StudyNotes
            chapter={currentChapter}
            reviewedSections={reviewedSections[activeChapter]}
            onToggleReviewed={handleToggleReviewed}
            onStartQuiz={() => {
              setActiveView('quiz');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        ) : (
          <QuizEngine
            chapterId={activeChapter}
            chapterTitle={currentChapter.title}
            questions={currentQuestions}
            state={quizStates[activeChapter]}
            onUpdateState={handleUpdateQuizState}
            onReset={handleResetQuiz}
          />
        )}
      </main>

      <footer className="no-print border-t border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-950/60 py-5 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <p>
            AI Midterm Prep • Chapter 1 &amp; Chapter 2 Study Notes + 160 Practice Questions
          </p>
          <p>Progress is saved locally in your browser • Good luck on your exam!</p>
        </div>
      </footer>
    </div>
  );
}
