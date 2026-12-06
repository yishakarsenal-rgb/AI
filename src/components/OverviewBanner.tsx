"use client";

import React from "react";
import { ChapterContent } from "@/data/chapters";
import { ChapterId } from "@/data/questions";
import { BookOpenIcon, CheckCircleIcon, ClipboardCheckIcon } from "./Icons";

export interface ChapterStats {
  reviewedSections: number;
  totalSections: number;
  answeredCount: number;
  correctCount: number;
  totalQuestions: number;
  breakdownLabel: string;
}

interface OverviewBannerProps {
  chapters: ChapterContent[];
  activeChapter: ChapterId;
  activeView: "notes" | "quiz";
  statsByChapter: Record<ChapterId, ChapterStats>;
  onNavigate: (chapter: ChapterId, view: "notes" | "quiz") => void;
}

export function OverviewBanner({
  chapters,
  activeChapter,
  activeView,
  statsByChapter,
  onNavigate,
}: OverviewBannerProps) {
  return (
    <section className="no-print mb-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {chapters.map((chapter) => {
          const stats = statsByChapter[chapter.id];
          const isCurrent = activeChapter === chapter.id;
          const pct = Math.round(
            (stats.answeredCount / stats.totalQuestions) * 100,
          );
          const accuracy =
            stats.answeredCount > 0
              ? Math.round((stats.correctCount / stats.answeredCount) * 100)
              : null;

          return (
            <div
              key={chapter.id}
              className={`rounded-2xl p-5 border transition-all ${
                isCurrent
                  ? "bg-white dark:bg-slate-900 border-primary-300 dark:border-primary-700 shadow-md shadow-primary-500/5 ring-1 ring-primary-500/20"
                  : "bg-white/75 dark:bg-slate-900/70 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700"
              }`}
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold uppercase tracking-wider text-primary-600 dark:text-primary-400">
                      {chapter.numberLabel}
                    </span>
                    {isCurrent && (
                      <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-primary-100 text-primary-700 dark:bg-primary-900/50 dark:text-primary-300">
                        Active
                      </span>
                    )}
                  </div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white leading-snug">
                    {chapter.title}
                  </h2>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                    {stats.answeredCount}/{stats.totalQuestions} Qs
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    {accuracy !== null
                      ? `${accuracy}% accuracy`
                      : "Not started"}
                  </div>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mb-3 line-clamp-2">
                {chapter.subtitle}
              </p>

              <div className="mb-4">
                <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 mb-1">
                  <span className="inline-flex items-center gap-1">
                    <CheckCircleIcon className="w-3.5 h-3.5 text-emerald-500" />
                    {stats.reviewedSections}/{stats.totalSections} note sections
                    reviewed
                  </span>
                  <span>{stats.breakdownLabel}</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-primary-500 to-accent-500 transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onNavigate(chapter.id, "notes")}
                  className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                    isCurrent && activeView === "notes"
                      ? "bg-primary-600 text-white shadow-sm"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
                  }`}
                >
                  <BookOpenIcon className="w-4 h-4" />
                  <span>Read Notes</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate(chapter.id, "quiz")}
                  className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                    isCurrent && activeView === "quiz"
                      ? "bg-primary-600 text-white shadow-sm"
                      : "bg-primary-50 dark:bg-primary-950/60 text-primary-700 dark:text-primary-300 border border-primary-200/70 dark:border-primary-800/60 hover:bg-primary-100 dark:hover:bg-primary-900/50"
                  }`}
                >
                  <ClipboardCheckIcon className="w-4 h-4" />
                  <span>Practice {stats.totalQuestions} Qs</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
