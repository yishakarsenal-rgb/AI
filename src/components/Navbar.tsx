"use client";

import React, { useState } from "react";
import { ChapterContent } from "@/data/chapters";
import { ChapterId } from "@/data/questions";
import {
  BookOpenIcon,
  ClipboardCheckIcon,
  GraduationCapIcon,
  MoonIcon,
  ShareIcon,
  SunIcon,
} from "./Icons";

export type AppView = "overview" | "notes" | "quiz";

interface NavbarProps {
  chapters: ChapterContent[];
  activeChapter: ChapterId;
  onSelectChapter: (chapter: ChapterId) => void;
  activeView: AppView;
  onSelectView: (view: AppView) => void;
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
    <header className="no-print sticky top-0 z-40 border-b border-neutral-200 dark:border-neutral-800 bg-white/90 dark:bg-black/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Row: Brand, Primary Mode Tabs, Actions */}
        <div className="flex items-center justify-between gap-3 h-14">
          <button
            type="button"
            onClick={() => onSelectView("overview")}
            className="flex items-center gap-2.5 text-left group focus:outline-none"
          >
            <div className="w-8 h-8 rounded-lg bg-neutral-950 dark:bg-white text-white dark:text-black flex items-center justify-center transition-transform group-hover:scale-105">
              <GraduationCapIcon className="w-4 h-4" />
            </div>
            <div className="leading-tight">
              <span className="font-bold text-sm sm:text-base tracking-tight text-neutral-950 dark:text-white block">
                AI Exam Prep
              </span>
              <span className="text-[11px] text-neutral-500 dark:text-neutral-400 hidden sm:block">
                Chapters 1–4 • {totalQuestions} Questions
              </span>
            </div>
          </button>

          {/* Primary Navigation: Overview / Notes / Quiz */}
          <nav
            aria-label="Primary Navigation"
            className="inline-flex items-center rounded-lg p-0.5 bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800"
          >
            <button
              type="button"
              onClick={() => onSelectView("overview")}
              className={`px-2.5 sm:px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                activeView === "overview"
                  ? "bg-white dark:bg-black text-neutral-950 dark:text-white shadow-sm"
                  : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white"
              }`}
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => onSelectView("notes")}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                activeView === "notes"
                  ? "bg-white dark:bg-black text-neutral-950 dark:text-white shadow-sm"
                  : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white"
              }`}
            >
              <BookOpenIcon className="w-3.5 h-3.5" />
              <span>Notes</span>
            </button>
            <button
              type="button"
              onClick={() => onSelectView("quiz")}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                activeView === "quiz"
                  ? "bg-white dark:bg-black text-neutral-950 dark:text-white shadow-sm"
                  : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white"
              }`}
            >
              <ClipboardCheckIcon className="w-3.5 h-3.5" />
              <span>
                Quiz
                {activeView !== "overview" ? ` (${activeQuestionCount})` : ""}
              </span>
            </button>
          </nav>

          {/* Right Utilities */}
          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center gap-2 px-2.5 py-1 rounded-lg bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-xs font-medium text-neutral-700 dark:text-neutral-300 tabular-nums">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>
                {totalAnswered}/{totalQuestions}
              </span>
            </div>

            <button
              type="button"
              onClick={handleShare}
              title="Copy link to share with classmates"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-900 text-xs font-medium transition-colors"
            >
              <ShareIcon className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">
                {copied ? "Copied" : "Share"}
              </span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                isDark
                  ? "Switch to pure light mode"
                  : "Switch to pure black dark mode"
              }
              className="p-1.5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors"
            >
              {isDark ? (
                <SunIcon className="w-4 h-4 text-amber-400" />
              ) : (
                <MoonIcon className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {activeView !== "overview" && (
          <div className="flex items-center gap-2 py-2 border-t border-neutral-200/70 dark:border-neutral-800/80 overflow-x-auto no-scrollbar">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500 shrink-0 mr-1">
              Chapters
            </span>
            {chapters.map((ch) => {
              const isSelected = activeChapter === ch.id;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => onSelectChapter(ch.id)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-all border ${
                    isSelected
                      ? "bg-neutral-950 dark:bg-white text-white dark:text-black border-neutral-950 dark:border-white"
                      : "bg-white dark:bg-black text-neutral-600 dark:text-neutral-400 border-neutral-200 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-600 hover:text-neutral-950 dark:hover:text-white"
                  }`}
                >
                  {ch.shortTitle}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </header>
  );
}
