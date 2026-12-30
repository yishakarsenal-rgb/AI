"use client";

import React, { useEffect, useMemo, useState } from "react";
import { chapters } from "@/data/chapters";
import { ch1Questions } from "@/data/questions-ch1";
import { ch2Questions } from "@/data/questions-ch2";
import { ch3Questions } from "@/data/questions-ch3";
import { ch4Questions } from "@/data/questions-ch4";
import {
  ChapterId,
  FillBlankQuestion,
  isFillBlankCorrect,
  isWorkoutCorrect,
  McqQuestion,
  QuizQuestion,
  TrueFalseQuestion,
  WorkoutQuestion,
} from "@/data/questions";
import { AppView, Navbar } from "./Navbar";
import { ChapterStats, OverviewBanner } from "./OverviewBanner";
import { StudyNotes } from "./StudyNotes";
import { ChapterQuizState, QuizEngine } from "./QuizEngine";

const INITIAL_QUIZ_STATE: ChapterQuizState = {
  answers: {},
  checkedTextIds: {},
  flaggedIds: [],
  mode: "practice",
  examSubmitted: false,
};

const STORAGE_KEY = "ai-exam-prep-v2";

const QUESTIONS_BY_CHAPTER: Record<ChapterId, QuizQuestion[]> = {
  1: ch1Questions,
  2: ch2Questions,
  3: ch3Questions,
  4: ch4Questions,
};

interface StoredProgress {
  theme: "light" | "dark";
  reviewedSections: Record<ChapterId, string[]>;
  quizState: Record<ChapterId, ChapterQuizState>;
}

function computeStats(
  questions: QuizQuestion[],
  quiz: ChapterQuizState,
  reviewedCount: number,
  totalSections: number,
): ChapterStats {
  let answeredCount = 0;
  let correctCount = 0;

  for (const q of questions) {
    const ans = quiz.answers[q.id];
    const isText = q.type === "fill" || q.type === "workout";
    const hasAns =
      ans !== undefined &&
      (!isText || (typeof ans === "string" && ans.trim().length > 0));
    if (!hasAns) continue;

    answeredCount += 1;
    const revealed =
      quiz.mode === "exam"
        ? quiz.examSubmitted
        : isText
          ? Boolean(quiz.checkedTextIds[q.id])
          : true;

    if (revealed) {
      let ok = false;
      if (q.type === "tf") ok = ans === (q as TrueFalseQuestion).answer;
      else if (q.type === "mcq") ok = ans === (q as McqQuestion).correctIndex;
      else if (q.type === "fill")
        ok = isFillBlankCorrect(q as FillBlankQuestion, String(ans));
      else ok = isWorkoutCorrect(q as WorkoutQuestion, String(ans));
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
  const [activeChapter, setActiveChapter] = useState<ChapterId>(1);
  const [activeView, setActiveView] = useState<AppView>("overview");
  const [isDark, setIsDark] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  const [reviewedSections, setReviewedSections] = useState<
    Record<ChapterId, string[]>
  >({
    1: [],
    2: [],
    3: [],
    4: [],
  });
  const [quizStates, setQuizStates] = useState<
    Record<ChapterId, ChapterQuizState>
  >({
    1: { ...INITIAL_QUIZ_STATE },
    2: { ...INITIAL_QUIZ_STATE },
    3: { ...INITIAL_QUIZ_STATE },
    4: { ...INITIAL_QUIZ_STATE },
  });

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<StoredProgress>;
        if (parsed.theme === "dark") {
          setIsDark(true);
          document.documentElement.classList.add("dark");
        } else if (parsed.theme === "light") {
          setIsDark(false);
          document.documentElement.classList.remove("dark");
        }
        if (parsed.reviewedSections) {
          setReviewedSections({
            1: parsed.reviewedSections[1] ?? [],
            2: parsed.reviewedSections[2] ?? [],
            3: parsed.reviewedSections[3] ?? [],
            4: parsed.reviewedSections[4] ?? [],
          });
        }
        if (parsed.quizState) {
          setQuizStates({
            1: { ...INITIAL_QUIZ_STATE, ...(parsed.quizState[1] ?? {}) },
            2: { ...INITIAL_QUIZ_STATE, ...(parsed.quizState[2] ?? {}) },
            3: { ...INITIAL_QUIZ_STATE, ...(parsed.quizState[3] ?? {}) },
            4: { ...INITIAL_QUIZ_STATE, ...(parsed.quizState[4] ?? {}) },
          });
        }
      } else if (
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-color-scheme: dark)").matches
      ) {
        setIsDark(true);
        document.documentElement.classList.add("dark");
      }
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      const payload: StoredProgress = {
        theme: isDark ? "dark" : "light",
        reviewedSections,
        quizState: quizStates,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore quota errors
    }
  }, [hydrated, isDark, reviewedSections, quizStates]);

  const handleToggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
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
        [activeChapter]: exists
          ? list.filter((id) => id !== sectionId)
          : [...list, sectionId],
      };
    });
  };

  const handleUpdateQuizState = (
    updater: (prev: ChapterQuizState) => ChapterQuizState,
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

  const currentChapter =
    chapters.find((c) => c.id === activeChapter) ?? chapters[0];
  const currentQuestions = QUESTIONS_BY_CHAPTER[activeChapter];

  const statsByChapter = useMemo<Record<ChapterId, ChapterStats>>(() => {
    return {
      1: computeStats(
        ch1Questions,
        quizStates[1],
        reviewedSections[1].length,
        chapters[0].sections.length,
      ),
      2: computeStats(
        ch2Questions,
        quizStates[2],
        reviewedSections[2].length,
        chapters[1].sections.length,
      ),
      3: computeStats(
        ch3Questions,
        quizStates[3],
        reviewedSections[3].length,
        chapters[2].sections.length,
      ),
      4: computeStats(
        ch4Questions,
        quizStates[4],
        reviewedSections[4].length,
        chapters[3].sections.length,
      ),
    };
  }, [quizStates, reviewedSections]);

  const totalAnswered =
    statsByChapter[1].answeredCount +
    statsByChapter[2].answeredCount +
    statsByChapter[3].answeredCount +
    statsByChapter[4].answeredCount;
  const totalCorrect =
    statsByChapter[1].correctCount +
    statsByChapter[2].correctCount +
    statsByChapter[3].correctCount +
    statsByChapter[4].correctCount;
  const totalQuestions =
    statsByChapter[1].totalQuestions +
    statsByChapter[2].totalQuestions +
    statsByChapter[3].totalQuestions +
    statsByChapter[4].totalQuestions;

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-black text-neutral-950 dark:text-white">
      <Navbar
        chapters={chapters}
        activeChapter={activeChapter}
        onSelectChapter={(ch) => setActiveChapter(ch)}
        activeView={activeView}
        onSelectView={(v) => {
          setActiveView(v);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        activeQuestionCount={currentQuestions.length}
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        totalAnswered={totalAnswered}
        totalQuestions={totalQuestions}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {activeView === "overview" && (
          <OverviewBanner
            chapters={chapters}
            statsByChapter={statsByChapter}
            totalAnswered={totalAnswered}
            totalCorrect={totalCorrect}
            totalQuestions={totalQuestions}
            onNavigate={(ch, view) => {
              setActiveChapter(ch);
              setActiveView(view);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />
        )}

        {activeView === "notes" && (
          <StudyNotes
            chapter={currentChapter}
            questionCount={currentQuestions.length}
            reviewedSections={reviewedSections[activeChapter]}
            onToggleReviewed={handleToggleReviewed}
            onStartQuiz={() => {
              setActiveView("quiz");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />
        )}

        {activeView === "quiz" && (
          <QuizEngine
            chapterId={activeChapter}
            chapterTitle={currentChapter.title}
            hasCalculations={currentChapter.hasCalculations}
            questions={currentQuestions}
            state={quizStates[activeChapter]}
            onUpdateState={handleUpdateQuizState}
            onReset={handleResetQuiz}
          />
        )}
      </main>

      <footer className="no-print border-t border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black py-5 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-neutral-500 dark:text-neutral-400">
          <p>
            AI Exam Prep • Chapters 1–4 Study Notes + {totalQuestions} Practice
            &amp; Workout Questions
          </p>
          <p>
            Progress is saved locally in your browser • Pure Light &amp; Pure
            Black modes
          </p>
        </div>
      </footer>
    </div>
  );
}
