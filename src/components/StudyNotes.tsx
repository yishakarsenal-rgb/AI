"use client";

import React, { useEffect, useMemo, useState } from "react";
import { ChapterContent } from "@/data/chapters";
import {
  CheckCircleIcon,
  ClipboardCheckIcon,
  SearchIcon,
  SparklesIcon,
} from "./Icons";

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
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSectionId, setActiveSectionId] = useState<string>(
    chapter.sections[0]?.id ?? "",
  );

  useEffect(() => {
    setSearchQuery("");
    setActiveSectionId(chapter.sections[0]?.id ?? "");
  }, [chapter.id, chapter.sections]);

  const filteredSections = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return chapter.sections;
    return chapter.sections.filter((sec) => {
      if (
        sec.title.toLowerCase().includes(q) ||
        sec.summary.toLowerCase().includes(q)
      ) {
        return true;
      }
      if (sec.keyTakeaways.some((t) => t.toLowerCase().includes(q)))
        return true;
      if (
        sec.blocks.some(
          (b) =>
            (b.heading && b.heading.toLowerCase().includes(q)) ||
            b.points.some((p) => p.toLowerCase().includes(q)),
        )
      ) {
        return true;
      }
      if (
        sec.tables?.some(
          (tbl) =>
            tbl.headers.some((h) => h.toLowerCase().includes(q)) ||
            tbl.rows.some((r) =>
              r.some((cell) => cell.toLowerCase().includes(q)),
            ),
        )
      ) {
        return true;
      }
      if (
        sec.timeline?.some(
          (item) =>
            item.period.toLowerCase().includes(q) ||
            item.title.toLowerCase().includes(q) ||
            item.detail.toLowerCase().includes(q),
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
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="no-print lg:hidden space-y-3">
        <div className="relative">
          <SearchIcon className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={`Search ${chapter.numberLabel.toLowerCase()} notes...`}
            className="w-full pl-9 pr-3 py-2.5 text-sm rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 text-neutral-950 dark:text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white"
          />
        </div>
        <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
          {chapter.sections.map((sec) => {
            const isActive = activeSectionId === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => scrollToSection(sec.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap border transition-colors ${
                  isActive
                    ? "bg-neutral-950 dark:bg-white text-white dark:text-black border-neutral-950 dark:border-white"
                    : "bg-white dark:bg-neutral-950 text-neutral-600 dark:text-neutral-400 border-neutral-200 dark:border-neutral-800"
                }`}
              >
                {sec.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Desktop Sticky Sidebar TOC */}
      <aside className="no-print hidden lg:block lg:col-span-4 xl:col-span-3 lg:sticky lg:top-28 space-y-4">
        <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 p-4">
          <div className="flex items-center justify-between mb-3">
            <div>
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                {chapter.numberLabel}
              </span>
              <h3 className="text-sm font-bold text-neutral-950 dark:text-white">
                Contents ({chapter.sections.length})
              </h3>
            </div>
            <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
              ~{chapter.estimatedReadMinutes} min
            </span>
          </div>

          <div className="relative mb-3">
            <SearchIcon className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search ${chapter.numberLabel.toLowerCase()}...`}
              className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-black text-neutral-950 dark:text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white"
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
                  className={`w-full flex items-center justify-between gap-2 text-left px-3 py-2 rounded-xl text-xs transition-colors ${
                    isActive
                      ? "bg-neutral-950 dark:bg-white text-white dark:text-black font-semibold"
                      : "text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-900 hover:text-neutral-950 dark:hover:text-white"
                  }`}
                >
                  <span className="truncate">{sec.title}</span>
                  {isReviewed && (
                    <CheckCircleIcon
                      className={`w-3.5 h-3.5 shrink-0 ${
                        isActive
                          ? "text-emerald-400 dark:text-emerald-600"
                          : "text-emerald-500"
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="mt-4 pt-4 border-t border-neutral-200 dark:border-neutral-800 space-y-2">
            <button
              type="button"
              onClick={onStartQuiz}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-neutral-950 dark:bg-white text-white dark:text-black hover:bg-neutral-800 dark:hover:bg-neutral-200 text-xs font-bold transition-colors"
            >
              <ClipboardCheckIcon className="w-4 h-4" />
              <span>Practice Quiz ({questionCount} Qs)</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="w-full px-4 py-2 rounded-xl border border-neutral-200 dark:border-neutral-800 text-xs font-semibold text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors"
            >
              Print / Save PDF
            </button>
          </div>
        </div>
      </aside>

      {/* Main Notes Content */}
      <div className="lg:col-span-8 xl:col-span-9 space-y-6">
        <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 p-6 sm:p-8 animate-card-enter">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 font-mono text-xs font-bold text-neutral-900 dark:text-neutral-100">
              {chapter.numberLabel}
            </span>
            <span className="text-xs text-neutral-500 dark:text-neutral-400">
              {chapter.instructorNote}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-neutral-950 dark:text-white tracking-tight mb-2">
            {chapter.title}
          </h1>
          <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
            {chapter.subtitle}
          </p>
        </div>

        {filteredSections.length === 0 ? (
          <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 p-10 text-center">
            <p className="text-neutral-600 dark:text-neutral-400 text-sm mb-3">
              No notes matched &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="px-4 py-2 rounded-xl bg-neutral-950 dark:bg-white text-white dark:text-black text-xs font-semibold"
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
                className="scroll-mt-28 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 p-6 sm:p-8 space-y-6 animate-card-enter"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-neutral-200 dark:border-neutral-800 pb-4">
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-neutral-950 dark:text-white tracking-tight">
                      {section.title}
                    </h2>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
                      {section.summary}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleReviewed(section.id)}
                    className={`no-print inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors shrink-0 ${
                      isReviewed
                        ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300"
                        : "bg-neutral-50 dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                    }`}
                  >
                    <CheckCircleIcon className="w-4 h-4" />
                    <span>{isReviewed ? "Reviewed" : "Mark Reviewed"}</span>
                  </button>
                </div>

                {/* Chapter 2 Agent-Environment Loop */}
                {chapter.id === 2 &&
                  section.id === "turing-and-agent-basics" && (
                    <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-black p-4 sm:p-5">
                      <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-3">
                        Agent–Environment Interaction Loop
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center text-center text-xs sm:text-sm">
                        <div className="rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 p-3">
                          <div className="font-bold text-neutral-950 dark:text-white">
                            Environment
                          </div>
                          <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                            World state &amp; dynamics
                          </div>
                        </div>
                        <div className="flex flex-col gap-2">
                          <div className="rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/70 px-3 py-1.5 text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                            Sensors → Percepts →
                          </div>
                          <div className="rounded-lg bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 px-3 py-1.5 text-xs font-semibold text-neutral-800 dark:text-neutral-200">
                            ← Effectors ← Actions
                          </div>
                        </div>
                        <div className="rounded-xl bg-white dark:bg-neutral-950 border border-neutral-900 dark:border-white p-3">
                          <div className="font-bold text-neutral-950 dark:text-white">
                            Intelligent Agent
                          </div>
                          <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5 font-mono">
                            f : P* → A
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                {/* Chapter 4 KB Tell/Ask Architecture */}
                {chapter.id === 4 &&
                  section.id === "kb-agents-and-representation" && (
                    <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-black p-4 sm:p-5">
                      <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-3">
                        Knowledge-Based Agent Architecture
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center text-center text-xs sm:text-sm">
                        <div className="rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 p-3">
                          <div className="font-bold text-neutral-950 dark:text-white">
                            Knowledge Base (KB)
                          </div>
                          <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                            Facts &amp; Rules (Sentences)
                          </div>
                        </div>
                        <div className="flex flex-col gap-2">
                          <div className="rounded-lg bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 px-3 py-1.5 text-xs font-semibold text-neutral-800 dark:text-neutral-200">
                            TELL (New Percepts) →
                          </div>
                          <div className="rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/70 px-3 py-1.5 text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                            ← ASK (Inferred Answers)
                          </div>
                        </div>
                        <div className="rounded-xl bg-white dark:bg-neutral-950 border border-neutral-900 dark:border-white p-3">
                          <div className="font-bold text-neutral-950 dark:text-white">
                            Inference Engine
                          </div>
                          <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5 font-mono">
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
                        <h3 className="text-base sm:text-lg font-bold text-neutral-900 dark:text-neutral-100">
                          {block.heading}
                        </h3>
                      )}
                      <ul className="space-y-2">
                        {block.points.map((pt, pIdx) => (
                          <li
                            key={pIdx}
                            className="flex items-start gap-2.5 text-sm sm:text-[15px] text-neutral-700 dark:text-neutral-300 leading-relaxed"
                          >
                            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-neutral-400 dark:bg-neutral-600 shrink-0" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {section.timeline && section.timeline.length > 0 && (
                  <div className="pt-2">
                    <h3 className="text-base font-bold text-neutral-950 dark:text-white mb-4">
                      Historical Milestones Timeline
                    </h3>
                    <div className="relative pl-6 border-l border-neutral-300 dark:border-neutral-800 space-y-4">
                      {section.timeline.map((item, idx) => (
                        <div key={idx} className="relative">
                          <span className="absolute -left-[29px] top-1.5 w-2.5 h-2.5 rounded-full bg-neutral-950 dark:bg-white ring-4 ring-white dark:ring-neutral-950" />
                          <div className="flex flex-wrap items-baseline gap-2">
                            <span className="inline-block px-2 py-0.5 rounded bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-950 dark:text-white font-mono text-xs font-bold">
                              {item.period}
                            </span>
                            <span className="font-bold text-sm text-neutral-950 dark:text-white">
                              {item.title}
                            </span>
                          </div>
                          <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-0.5">
                            {item.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {section.codeSnippet && (
                  <div className="rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-800">
                    <div className="px-4 py-2 bg-neutral-100 dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800 text-xs font-semibold text-neutral-800 dark:text-neutral-200">
                      {section.codeSnippet.title}
                    </div>
                    <pre className="p-4 bg-neutral-950 dark:bg-black text-neutral-100 font-mono text-xs sm:text-sm overflow-x-auto leading-relaxed">
                      <code>{section.codeSnippet.code}</code>
                    </pre>
                  </div>
                )}

                {section.tables &&
                  section.tables.map((tbl, tIdx) => (
                    <div key={tIdx} className="space-y-2">
                      {tbl.caption && (
                        <h4 className="text-sm font-bold text-neutral-900 dark:text-neutral-100">
                          {tbl.caption}
                        </h4>
                      )}
                      <div className="overflow-x-auto rounded-xl border border-neutral-200 dark:border-neutral-800">
                        <table className="w-full text-left border-collapse text-xs sm:text-sm">
                          <thead>
                            <tr className="bg-neutral-100 dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100">
                              {tbl.headers.map((h, hIdx) => (
                                <th
                                  key={hIdx}
                                  className="px-4 py-2.5 font-bold border-b border-neutral-200 dark:border-neutral-800"
                                >
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                            {tbl.rows.map((row, rIdx) => (
                              <tr
                                key={rIdx}
                                className="hover:bg-neutral-50 dark:hover:bg-neutral-900/60 transition-colors"
                              >
                                {row.map((cell, cIdx) => (
                                  <td
                                    key={cIdx}
                                    className={`px-4 py-2.5 align-top ${
                                      cIdx === 0
                                        ? "font-semibold text-neutral-950 dark:text-white"
                                        : "text-neutral-600 dark:text-neutral-400"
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

                <div className="rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/60 p-4">
                  <div className="flex items-center gap-2 text-amber-900 dark:text-amber-300 font-bold text-xs uppercase tracking-wider mb-2">
                    <SparklesIcon className="w-4 h-4" />
                    <span>High-Yield Exam Takeaways</span>
                  </div>
                  <ul className="space-y-1.5">
                    {section.keyTakeaways.map((tk, kIdx) => (
                      <li
                        key={kIdx}
                        className="text-xs sm:text-sm text-amber-950 dark:text-amber-100/90 flex items-start gap-2"
                      >
                        <span className="font-bold text-amber-600 dark:text-amber-400">
                          •
                        </span>
                        <span>{tk}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })
        )}

        {/* Bottom CTA */}
        <div className="no-print rounded-2xl border border-neutral-900 dark:border-neutral-700 bg-neutral-950 dark:bg-neutral-950 p-6 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold">
              Ready to practice {chapter.numberLabel}?
            </h3>
            <p className="text-sm text-neutral-400 mt-0.5">
              {chapter.hasCalculations
                ? "30 True/False, 30 Multiple Choice, 20 Fill-in-the-Blank, and 35 Calculation/Workout problems."
                : "30 True/False, 30 Multiple Choice, and 20 Fill-in-the-Blank questions."}
            </p>
          </div>
          <button
            type="button"
            onClick={onStartQuiz}
            className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-black font-bold text-sm hover:bg-neutral-200 transition-colors"
          >
            <ClipboardCheckIcon className="w-4 h-4" />
            <span>Start Chapter {chapter.id} Quiz</span>
          </button>
        </div>
      </div>
    </div>
  );
}
