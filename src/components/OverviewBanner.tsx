'use client';

import React from 'react';
import { ChapterContent } from '@/data/chapters';
import { ChapterId } from '@/data/questions';
import { BookOpenIcon, CheckCircleIcon, ClipboardCheckIcon } from './Icons';

export interface ChapterStats {
  reviewedSections: number;
  totalSections: number;
  answeredCount: number;
  correctCount: number;
  totalQuestions: number;
}

interface OverviewBannerProps {
  chapters: ChapterContent[];
  activeChapter: ChapterId;
  activeView: 'notes' | 'quiz';
  statsByChapter: Record<ChapterId, ChapterStats>;
  onNavigate: (chapter: ChapterId, view: 'notes' | 'quiz') => void;
}

export function OverviewBanner({
  chapters,
  activeChapter,
  activeView,
  statsByChapter,
  onNavigate,
}: OverviewBannerProps) {
  return (
    <section className="no-print mb-7">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {chapters.map((chapter) => {
          const stats = statsByChapter[chapter.id];
          const isCurrent = activeChapter === chapter.id;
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
              className={`group rounded-2xl p-4 sm:p-5 border transition-all duration-200 flex flex-col justify-between ${
                isCurrent
                  ? 'bg-white dark:bg-slate-900 border-primary-400 dark:border-primary-600 shadow-glow ring-1 ring-primary-500/20'
                  : 'bg-white/85 dark:bg-slate-900/75 border-slate-200/90 dark:border-slate-800 shadow-soft hover:border-slate-300 dark:hover:border-slate-700 hover:-translate-y-0.5'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-primary-600 dark:text-primary-400">
                      {chapter.numberLabel}
                    </span>
                    {chapter.hasCalculations && (
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-accent-50 text-accent-700 dark:bg-accent-950/70 dark:text-accent-300 border border-accent-200/70 dark:border-accent-800/60">
                        +Workouts
                      </span>
                    )}
                  </div>
                  {isCurrent && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-primary-100 text-primary-700 dark:bg-primary-900/60 dark:text-primary-300">
                      Active
                    </span>
                  )}
                </div>

                <h2 className="text-base font-bold text-slate-900 dark:text-white leading-snug mb-1.5">
                  {chapter.title}
                </h2>

                <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 mb-3">
                  {chapter.subtitle}
                </p>
              </div>

              <div>
                <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 mb-1.5">
                  <span className="inline-flex items-center gap-1">
                    <CheckCircleIcon className="w-3.5 h-3.5 text-emerald-500" />
                    {stats.reviewedSections}/{stats.totalSections} notes
                  </span>
                  <span className="font-semibold text-slate-700 dark:text-slate-300">
                    {stats.answeredCount}/{stats.totalQuestions} Qs
                    {accuracy !== null ? ` • ${accuracy}%` : ''}
                  </span>
                </div>

                <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden mb-2">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-primary-500 to-accent-500 transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>

                <div className="text-[10px] font-medium text-slate-500 dark:text-slate-400 mb-3">
                  {chapter.hasCalculations
                    ? '30 T/F • 30 MCQ • 20 Fill • 35 Workout'
                    : '30 T/F • 30 MCQ • 20 Fill'}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onNavigate(chapter.id, 'notes')}
                    className={`flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                      isCurrent && activeView === 'notes'
                        ? 'bg-primary-600 text-white shadow-sm'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    <BookOpenIcon className="w-3.5 h-3.5" />
                    <span>Notes</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate(chapter.id, 'quiz')}
                    className={`flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                      isCurrent && activeView === 'quiz'
                        ? 'bg-primary-600 text-white shadow-sm'
                        : 'bg-primary-50 dark:bg-primary-950/60 text-primary-700 dark:text-primary-300 border border-primary-200/70 dark:border-primary-800/60 hover:bg-primary-100 dark:hover:bg-primary-900/50'
                    }`}
                  >
                    <ClipboardCheckIcon className="w-3.5 h-3.5" />
                    <span>Quiz ({stats.totalQuestions})</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
