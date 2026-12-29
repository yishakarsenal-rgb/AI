'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { ChapterContent } from '@/data/chapters';
import {
  CheckCircleIcon,
  ClipboardCheckIcon,
  SearchIcon,
  SparklesIcon,
} from './Icons';

interface StudyNotesProps {
  chapter: ChapterContent;
  questionCount: number;
  reviewedSections: string[];
  onToggleReviewed: (sectionId: string) => void;
  onStartQuiz: () => void;
}

export function StudyNotes({
  chapter,
  questionCount,
  reviewedSections,
  onToggleReviewed,
  onStartQuiz,
}: StudyNotesProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSectionId, setActiveSectionId] = useState<string>(
    chapter.sections[0]?.id ?? ''
  );

  useEffect(() => {
    setSearchQuery('');
    setActiveSectionId(chapter.sections[0]?.id ?? '');
  }, [chapter.id, chapter.sections]);

  const filteredSections = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return chapter.sections;
    return chapter.sections.filter((sec) => {
      if (sec.title.toLowerCase().includes(q) || sec.summary.toLowerCase().includes(q)) {
        return true;
      }
      if (sec.keyTakeaways.some((t) => t.toLowerCase().includes(q))) return true;
      if (
        sec.blocks.some(
          (b) =>
            (b.heading && b.heading.toLowerCase().includes(q)) ||
            b.points.some((p) => p.toLowerCase().includes(q))
        )
      ) {
        return true;
      }
      if (
        sec.tables?.some(
          (tbl) =>
            tbl.headers.some((h) => h.toLowerCase().includes(q)) ||
            tbl.rows.some((r) => r.some((cell) => cell.toLowerCase().includes(q)))
        )
      ) {
        return true;
      }
      if (
        sec.timeline?.some(
          (item) =>
            item.period.toLowerCase().includes(q) ||
            item.title.toLowerCase().includes(q) ||
            item.detail.toLowerCase().includes(q)
        )
      ) {
        return true;
      }
      if (sec.codeSnippet?.code.toLowerCase().includes(q)) return true;
      return false;
    });
  }, [chapter.sections, searchQuery]);

  const scrollToSection = (id: string) => {
    setActiveSectionId(id);
    const el = document.getElementById(`section-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Sticky Sidebar TOC */}
      <aside className="no-print lg:col-span-4 xl:col-span-3 lg:sticky lg:top-20 space-y-4">
        <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-soft">
          <div className="flex items-center justify-between mb-3">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-primary-600 dark:text-primary-400">
                {chapter.numberLabel}
              </span>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Contents ({chapter.sections.length} sections)
              </h3>
            </div>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              ~{chapter.estimatedReadMinutes} min
            </span>
          </div>

          <div className="relative mb-3">
            <SearchIcon className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search ${chapter.numberLabel.toLowerCase()}...`}
              className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <nav className="space-y-1" aria-label="Chapter Sections">
            {chapter.sections.map((sec) => {
              const isReviewed = reviewedSections.includes(sec.id);
              const isActive = activeSectionId === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => scrollToSection(sec.id)}
                  className={`w-full flex items-center justify-between gap-2 text-left px-3 py-2 rounded-xl text-xs sm:text-sm transition-all ${
                    isActive
                      ? 'bg-primary-50 dark:bg-primary-950/60 text-primary-700 dark:text-primary-300 font-semibold'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <span className="truncate">{sec.title}</span>
                  {isReviewed && (
                    <CheckCircleIcon className="w-4 h-4 text-emerald-500 shrink-0" />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2">
            <button
              type="button"
              onClick={onStartQuiz}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold shadow-sm transition-all hover:-translate-y-0.5"
            >
              <ClipboardCheckIcon className="w-4 h-4" />
              <span>Test Yourself ({questionCount} Qs)</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="w-full px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              Print / Save PDF Notes
            </button>
          </div>
        </div>
      </aside>

      {/* Main Notes Content */}
      <div className="lg:col-span-8 xl:col-span-9 space-y-6">
        <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-gradient-to-br from-white via-white to-primary-50/50 dark:from-slate-900 dark:via-slate-900 dark:to-primary-950/25 p-6 sm:p-8 shadow-soft animate-card-enter">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-primary-100 text-primary-700 dark:bg-primary-900/50 dark:text-primary-300">
              {chapter.numberLabel} Study Guide
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {chapter.instructorNote}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-2">
            {chapter.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {chapter.subtitle}
          </p>
        </div>

        {filteredSections.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-10 text-center">
            <p className="text-slate-600 dark:text-slate-400 text-sm mb-3">
              No notes matched &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="px-4 py-2 rounded-xl bg-primary-600 text-white text-xs font-semibold"
            >
              Clear Search
            </button>
          </div>
        ) : (
          filteredSections.map((section) => {
            const isReviewed = reviewedSections.includes(section.id);
            return (
              <article
                key={section.id}
                id={`section-${section.id}`}
                className="scroll-mt-24 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-soft space-y-6 animate-card-enter"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                      {section.title}
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                      {section.summary}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleReviewed(section.id)}
                    className={`no-print inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all shrink-0 ${
                      isReviewed
                        ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-700 text-emerald-700 dark:text-emerald-300'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    <CheckCircleIcon className="w-4 h-4" />
                    <span>{isReviewed ? 'Reviewed' : 'Mark Reviewed'}</span>
                  </button>
                </div>

                {/* Chapter 2 Visual Loop Diagram */}
                {chapter.id === 2 && section.id === 'turing-and-agent-basics' && (
                  <div className="rounded-xl border border-primary-200/70 dark:border-primary-800/60 bg-primary-50/50 dark:bg-primary-950/20 p-4 sm:p-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-primary-700 dark:text-primary-300 mb-3">
                      Agent–Environment Interaction Loop
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center text-center text-xs sm:text-sm">
                      <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-3 shadow-sm">
                        <div className="font-bold text-slate-900 dark:text-white">Environment</div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          World state &amp; dynamics
                        </div>
                      </div>
                      <div className="flex flex-col gap-2">
                        <div className="rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 px-3 py-1.5 text-xs font-semibold text-emerald-800 dark:text-emerald-200">
                          Sensors → Percepts →
                        </div>
                        <div className="rounded-lg bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200 dark:border-indigo-800 px-3 py-1.5 text-xs font-semibold text-indigo-800 dark:text-indigo-200">
                          ← Effectors ← Actions
                        </div>
                      </div>
                      <div className="rounded-xl bg-white dark:bg-slate-900 border border-primary-300 dark:border-primary-700 p-3 shadow-sm">
                        <div className="font-bold text-primary-700 dark:text-primary-300">
                          Intelligent Agent
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 font-mono">
                          f : P* → A
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Chapter 4 Tell/Ask & Entailment Visual */}
                {chapter.id === 4 && section.id === 'kb-agents-and-representation' && (
                  <div className="rounded-xl border border-accent-200/70 dark:border-accent-800/60 bg-accent-50/50 dark:bg-accent-950/20 p-4 sm:p-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-accent-700 dark:text-accent-300 mb-3">
                      Knowledge-Based Agent Architecture
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center text-center text-xs sm:text-sm">
                      <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-3 shadow-sm">
                        <div className="font-bold text-slate-900 dark:text-white">Knowledge Base (KB)</div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          Facts &amp; Rules (Sentences)
                        </div>
                      </div>
                      <div className="flex flex-col gap-2">
                        <div className="rounded-lg bg-sky-50 dark:bg-sky-950/50 border border-sky-200 dark:border-sky-800 px-3 py-1.5 text-xs font-semibold text-sky-800 dark:text-sky-200">
                          TELL (New Percepts) →
                        </div>
                        <div className="rounded-lg bg-violet-50 dark:bg-violet-950/50 border border-violet-200 dark:border-violet-800 px-3 py-1.5 text-xs font-semibold text-violet-800 dark:text-violet-200">
                          ← ASK (Inferred Answers)
                        </div>
                      </div>
                      <div className="rounded-xl bg-white dark:bg-slate-900 border border-accent-300 dark:border-accent-700 p-3 shadow-sm">
                        <div className="font-bold text-accent-700 dark:text-accent-300">
                          Inference Engine
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 font-mono">
                          KB ⊢ α (Proof)
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="space-y-5">
                  {section.blocks.map((block, idx) => (
                    <div key={idx} className="space-y-2.5">
                      {block.heading && (
                        <h3 className="text-base sm:text-lg font-bold text-slate-800 dark:text-slate-100">
                          {block.heading}
                        </h3>
                      )}
                      <ul className="space-y-2">
                        {block.points.map((pt, pIdx) => (
                          <li
                            key={pIdx}
                            className="flex items-start gap-2.5 text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed"
                          >
                            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary-500 shrink-0" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {section.timeline && section.timeline.length > 0 && (
                  <div className="pt-2">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">
                      Historical Milestones Timeline
                    </h3>
                    <div className="relative pl-6 border-l-2 border-primary-200 dark:border-primary-800 space-y-4">
                      {section.timeline.map((item, idx) => (
                        <div key={idx} className="relative">
                          <span className="absolute -left-[31px] top-1 w-3 h-3 rounded-full bg-primary-600 ring-4 ring-white dark:ring-slate-900" />
                          <div className="flex flex-wrap items-baseline gap-2">
                            <span className="inline-block px-2 py-0.5 rounded-md bg-primary-50 dark:bg-primary-950/60 text-primary-700 dark:text-primary-300 font-mono text-xs font-bold">
                              {item.period}
                            </span>
                            <span className="font-bold text-sm text-slate-900 dark:text-white">
                              {item.title}
                            </span>
                          </div>
                          <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
                            {item.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {section.codeSnippet && (
                  <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700">
                    <div className="px-4 py-2 bg-slate-100 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300">
                      {section.codeSnippet.title}
                    </div>
                    <pre className="p-4 bg-slate-950 text-slate-100 font-mono text-xs sm:text-sm overflow-x-auto leading-relaxed">
                      <code>{section.codeSnippet.code}</code>
                    </pre>
                  </div>
                )}

                {section.tables &&
                  section.tables.map((tbl, tIdx) => (
                    <div key={tIdx} className="space-y-2">
                      {tbl.caption && (
                        <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200">
                          {tbl.caption}
                        </h4>
                      )}
                      <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
                        <table className="w-full text-left border-collapse text-xs sm:text-sm">
                          <thead>
                            <tr className="bg-slate-100 dark:bg-slate-800/90 text-slate-800 dark:text-slate-100">
                              {tbl.headers.map((h, hIdx) => (
                                <th
                                  key={hIdx}
                                  className="px-4 py-2.5 font-bold border-b border-slate-200 dark:border-slate-700"
                                >
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                            {tbl.rows.map((row, rIdx) => (
                              <tr
                                key={rIdx}
                                className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors"
                              >
                                {row.map((cell, cIdx) => (
                                  <td
                                    key={cIdx}
                                    className={`px-4 py-2.5 align-top ${
                                      cIdx === 0
                                        ? 'font-semibold text-slate-900 dark:text-white'
                                        : 'text-slate-600 dark:text-slate-300'
                                    }`}
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ))}

                <div className="rounded-xl bg-amber-50/80 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-800/50 p-4">
                  <div className="flex items-center gap-2 text-amber-800 dark:text-amber-300 font-bold text-xs uppercase tracking-wider mb-2">
                    <SparklesIcon className="w-4 h-4" />
                    <span>High-Yield Exam Takeaways</span>
                  </div>
                  <ul className="space-y-1.5">
                    {section.keyTakeaways.map((tk, kIdx) => (
                      <li
                        key={kIdx}
                        className="text-xs sm:text-sm text-amber-950 dark:text-amber-100/90 flex items-start gap-2"
                      >
                        <span className="font-bold text-amber-600 dark:text-amber-400">•</span>
                        <span>{tk}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })
        )}

        <div className="no-print rounded-2xl border border-primary-200 dark:border-primary-800/70 bg-gradient-to-r from-primary-600 to-accent-600 p-6 text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-glow">
          <div>
            <h3 className="text-lg font-bold">
              Ready to practice {chapter.numberLabel}?
            </h3>
            <p className="text-sm text-primary-100 mt-0.5">
              {chapter.hasCalculations
                ? '30 True/False, 30 Multiple Choice, 20 Fill-in-the-Blank, and 35 Calculation/Workout problems with step-by-step solutions.'
                : '30 True/False, 30 Multiple Choice, and 20 Fill-in-the-Blank questions with instant explanations.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onStartQuiz}
            className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-primary-700 font-bold text-sm hover:bg-primary-50 transition-all hover:-translate-y-0.5 shadow-sm"
          >
            <ClipboardCheckIcon className="w-4 h-4" />
            <span>Start Chapter {chapter.id} Quiz</span>
          </button>
        </div>
      </div>
    </div>
  );
}
