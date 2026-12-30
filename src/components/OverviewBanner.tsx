"use client";

import React from "react";
import { ChapterContent } from "@/data/chapters";
import { ChapterId } from "@/data/questions";
import {
  BookOpenIcon,
  CheckCircleIcon,
  ChevronRightIcon,
  ClipboardCheckIcon,
} from "./Icons";

export interface ChapterStats {
  reviewedSections: number;
  totalSections: number;
  answeredCount: number;
  correctCount: number;
  totalQuestions: number;
}

interface OverviewBannerProps {
  chapters: ChapterContent[];
  statsByChapter: Record<ChapterId, ChapterStats>;
  totalAnswered: number;
  totalCorrect: number;
  totalQuestions: number;
  onNavigate: (chapter: ChapterId, view: "notes" | "quiz") => void;
}

export function OverviewBanner({
  chapters,
  statsByChapter,
  totalAnswered,
  totalCorrect,
  totalQuestions,
  onNavigate,
}: OverviewBannerProps) {
  const overallPct =
    totalQuestions > 0 ? Math.round((totalAnswered / totalQuestions) * 100) : 0;
  const overallAcc =
    totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : null;

  return (
    <div className="space-y-8 animate-card-enter">
      {/* Clean Hero Header */}
      <section className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 p-6 sm:p-8 lg:p-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 text-xs font-semibold text-neutral-700 dark:text-neutral-300">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>Artificial Intelligence Course Study Hub</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-neutral-950 dark:text-white">
              Master Chapters 1–4 before exam day.
            </h1>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Structured lecture notes, comparison tables, search &amp; logic
              derivations, plus{" "}
              <span className="font-semibold text-neutral-950 dark:text-white">
                {totalQuestions} practice questions
              </span>{" "}
              covering True/False, Multiple Choice, Fill-in-the-Blank, and
              Step-by-Step Workouts.
            </p>
          </div>

          <div className="lg:w-72 shrink-0 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-black p-4 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                Overall Progress
              </span>
              <span className="font-mono font-bold text-neutral-950 dark:text-white">
                {overallPct}%
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-neutral-200 dark:bg-neutral-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-neutral-950 dark:bg-white transition-all duration-300"
                style={{ width: `${overallPct}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-xs text-neutral-600 dark:text-neutral-400 tabular-nums">
              <span>
                {totalAnswered} / {totalQuestions} answered
              </span>
              <span>
                {overallAcc !== null
                  ? `${overallAcc}% accuracy`
                  : "Ready to start"}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Chapter Cards */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold tracking-tight text-neutral-950 dark:text-white">
            Course Chapters
          </h2>
          <span className="text-xs text-neutral-500 dark:text-neutral-400">
            Select notes to study or jump straight into a quiz
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {chapters.map((chapter) => {
            const stats = statsByChapter[chapter.id];
            const pct =
              stats.totalQuestions > 0
                ? Math.round((stats.answeredCount / stats.totalQuestions) * 100)
                : 0;
            const accuracy =
              stats.answeredCount > 0
                ? Math.round((stats.correctCount / stats.answeredCount) * 100)
                : null;

            return (
              <div
                key={chapter.id}
                className="group rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 p-5 sm:p-6 flex flex-col justify-between transition-all duration-150 hover:border-neutral-400 dark:hover:border-neutral-600"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 font-mono text-xs font-bold text-neutral-900 dark:text-neutral-100">
                      {chapter.numberLabel}
                    </span>

                    <div className="flex items-center gap-2">
                      {chapter.hasCalculations && (
                        <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold border border-emerald-200 dark:border-emerald-800/70 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300">
                          +35 Workouts
                        </span>
                      )}
                      <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                        ~{chapter.estimatedReadMinutes}m read
                      </span>
                    </div>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-neutral-950 dark:text-white tracking-tight mb-2">
                    {chapter.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mb-5">
                    {chapter.subtitle}
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Question Split Pills */}
                  <div className="flex flex-wrap gap-1.5 text-[11px] font-medium text-neutral-600 dark:text-neutral-400">
                    <span className="px-2 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-900">
                      30 T/F
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-900">
                      30 MCQ
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-900">
                      20 Fill
                    </span>
                    {chapter.hasCalculations && (
                      <span className="px-2 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-900 text-neutral-900 dark:text-neutral-200 font-semibold">
                        35 Workout
                      </span>
                    )}
                  </div>

                  {/* Progress Bar */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400">
                      <span className="inline-flex items-center gap-1.5">
                        <CheckCircleIcon className="w-3.5 h-3.5 text-emerald-500" />
                        {stats.reviewedSections}/{stats.totalSections} note
                        sections
                      </span>
                      <span className="font-mono font-semibold text-neutral-800 dark:text-neutral-200">
                        {stats.answeredCount}/{stats.totalQuestions} Qs
                        {accuracy !== null ? ` • ${accuracy}%` : ""}
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-neutral-100 dark:bg-neutral-900 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-neutral-950 dark:bg-white transition-all duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => onNavigate(chapter.id, "notes")}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black text-neutral-900 dark:text-white hover:bg-neutral-100 dark:hover:bg-neutral-900 text-xs sm:text-sm font-semibold transition-colors"
                    >
                      <BookOpenIcon className="w-4 h-4" />
                      <span>Read Notes</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate(chapter.id, "quiz")}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-neutral-950 dark:bg-white text-white dark:text-black hover:bg-neutral-800 dark:hover:bg-neutral-200 text-xs sm:text-sm font-semibold transition-colors"
                    >
                      <ClipboardCheckIcon className="w-4 h-4" />
                      <span>Quiz ({stats.totalQuestions})</span>
                      <ChevronRightIcon className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
