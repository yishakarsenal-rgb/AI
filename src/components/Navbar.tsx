"use client";

import React, { useState } from "react";
import { ChapterId } from "@/data/questions";
import {
  BookOpenIcon,
  ClipboardCheckIcon,
  GraduationCapIcon,
  MoonIcon,
  ShareIcon,
  SunIcon,
} from "./Icons";

interface NavbarProps {
  activeChapter: ChapterId;
  onSelectChapter: (chapter: ChapterId) => void;
  activeView: "notes" | "quiz";
  onSelectView: (view: "notes" | "quiz") => void;
  isDark: boolean;
  onToggleTheme: () => void;
  currentChapterQuestionsCount: number;
  totalAnswered: number;
  totalQuestions: number;
}

export function Navbar({
  activeChapter,
  onSelectChapter,
  activeView,
  onSelectView,
  isDark,
  onToggleTheme,
  currentChapterQuestionsCount,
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
      // Fallback if clipboard is unavailable
    }
  };

  return (
    <header className="no-print sticky top-0 z-40 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3 py-3">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-600 to-accent-600 text-white flex items-center justify-center shadow-sm">
              <GraduationCapIcon className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-900 dark:text-white tracking-tight text-base sm:text-lg">
                  AI Midterm Prep
                </span>
                <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-primary-50 text-primary-700 dark:bg-primary-950 dark:text-primary-300 border border-primary-200/70 dark:border-primary-800/70">
                  Ch. 1–3
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">
                Study Notes • {totalQuestions} Exam Questions (incl. 20 Ch. 3
                Calc &amp; Order)
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div
              className="inline-flex rounded-xl p-1 bg-slate-100 dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800"
              role="tablist"
              aria-label="Select Chapter"
            >
              <button
                type="button"
                onClick={() => onSelectChapter(1)}
                className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                  activeChapter === 1
                    ? "bg-white dark:bg-slate-800 text-primary-700 dark:text-primary-300 shadow-sm"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                }`}
              >
                Ch. 1: Intro to AI
              </button>
              <button
                type="button"
                onClick={() => onSelectChapter(2)}
                className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                  activeChapter === 2
                    ? "bg-white dark:bg-slate-800 text-primary-700 dark:text-primary-300 shadow-sm"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                }`}
              >
                Ch. 2: Intelligent Agents
              </button>
              <button
                type="button"
                onClick={() => onSelectChapter(3)}
                className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                  activeChapter === 3
                    ? "bg-white dark:bg-slate-800 text-primary-700 dark:text-primary-300 shadow-sm"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                }`}
              >
                Ch. 3: Search
              </button>
            </div>

            <div
              className="inline-flex rounded-xl p-1 bg-slate-100 dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800"
              role="tablist"
              aria-label="Select Study Mode"
            >
              <button
                type="button"
                onClick={() => onSelectView("notes")}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                  activeView === "notes"
                    ? "bg-primary-600 text-white shadow-sm"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                }`}
              >
                <BookOpenIcon className="w-4 h-4" />
                <span>Notes</span>
              </button>
              <button
                type="button"
                onClick={() => onSelectView("quiz")}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                  activeView === "quiz"
                    ? "bg-primary-600 text-white shadow-sm"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                }`}
              >
                <ClipboardCheckIcon className="w-4 h-4" />
                <span>Quiz ({currentChapterQuestionsCount})</span>
              </button>
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 text-xs font-medium text-slate-600 dark:text-slate-300">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>
                {totalAnswered}/{totalQuestions} done
              </span>
            </div>

            <button
              type="button"
              onClick={handleShare}
              title="Copy link to share with classmates"
              className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-medium transition-colors"
            >
              <ShareIcon className="w-4 h-4" />
              <span className="hidden sm:inline">
                {copied ? "Copied!" : "Share"}
              </span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Toggle dark mode"
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              {isDark ? (
                <SunIcon className="w-4 h-4 text-amber-400" />
              ) : (
                <MoonIcon className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
