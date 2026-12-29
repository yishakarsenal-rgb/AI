'use client';

import React, { useState } from 'react';
import { ChapterContent } from '@/data/chapters';
import { ChapterId } from '@/data/questions';
import {
  BookOpenIcon,
  ClipboardCheckIcon,
  GraduationCapIcon,
  MoonIcon,
  ShareIcon,
  SunIcon,
} from './Icons';

interface NavbarProps {
  chapters: ChapterContent[];
  activeChapter: ChapterId;
  onSelectChapter: (chapter: ChapterId) => void;
  activeView: 'notes' | 'quiz';
  onSelectView: (view: 'notes' | 'quiz') => void;
  activeQuestionCount: number;
  isDark: boolean;
  onToggleTheme: () => void;
  totalAnswered: number;
  totalQuestions: number;
}

export function Navbar({
  chapters,
  activeChapter,
  onSelectChapter,
  activeView,
  onSelectView,
  activeQuestionCount,
  isDark,
  onToggleTheme,
  totalAnswered,
  totalQuestions,
}: NavbarProps) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <header className="no-print sticky top-0 z-40 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/85 dark:bg-slate-950/85 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3 py-3">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-600 via-primary-500 to-accent-600 text-white flex items-center justify-center shadow-glow transition-transform hover:scale-105">
              <GraduationCapIcon className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-slate-900 dark:text-white tracking-tight text-base sm:text-lg">
                  AI Exam Prep
                </span>
                <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold bg-primary-50 text-primary-700 dark:bg-primary-950/80 dark:text-primary-300 border border-primary-200/80 dark:border-primary-800/70">
                  Ch. 1–4
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 hidden sm:block">
                Study Notes • {totalQuestions} Practice &amp; Workout Questions
              </p>
            </div>
          </div>

          {/* Chapter Switcher + Mode Switcher */}
          <div className="flex flex-wrap items-center gap-2 order-3 lg:order-2 w-full lg:w-auto justify-between lg:justify-center">
            <div
              className="inline-flex items-center rounded-xl p-1 bg-slate-100/90 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 overflow-x-auto max-w-full"
              role="tablist"
              aria-label="Select Chapter"
            >
              {chapters.map((ch) => {
                const isSelected = activeChapter === ch.id;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => onSelectChapter(ch.id)}
                    className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all duration-150 ${
                      isSelected
                        ? 'bg-white dark:bg-slate-800 text-primary-700 dark:text-primary-300 shadow-sm ring-1 ring-slate-200/70 dark:ring-slate-700'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    <span className="sm:hidden">Ch. {ch.id}</span>
                    <span className="hidden sm:inline">{ch.shortTitle}</span>
                  </button>
                );
              })}
            </div>

            <div
              className="inline-flex rounded-xl p-1 bg-slate-100/90 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800"
              role="tablist"
              aria-label="Select Study Mode"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeView === 'notes'}
                onClick={() => onSelectView('notes')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 ${
                  activeView === 'notes'
                    ? 'bg-primary-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                <BookOpenIcon className="w-4 h-4" />
                <span>Notes</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeView === 'quiz'}
                onClick={() => onSelectView('quiz')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 ${
                  activeView === 'quiz'
                    ? 'bg-primary-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                <ClipboardCheckIcon className="w-4 h-4" />
                <span>Quiz ({activeQuestionCount})</span>
              </button>
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 order-2 lg:order-3">
            <div className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>
                {totalAnswered}/{totalQuestions} done
              </span>
            </div>

            <button
              type="button"
              onClick={handleShare}
              title="Copy link to share with classmates"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold transition-colors"
            >
              <ShareIcon className="w-4 h-4" />
              <span className="hidden sm:inline">{copied ? 'Copied!' : 'Share'}</span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Toggle dark mode"
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              {isDark ? (
                <SunIcon className="w-4 h-4 text-amber-400" />
              ) : (
                <MoonIcon className="w-4 h-4 text-slate-700" />
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
