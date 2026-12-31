"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  ChapterId,
  FillBlankQuestion,
  isFillBlankCorrect,
  isWorkoutCorrect,
  McqQuestion,
  QuestionType,
  QuizQuestion,
  TrueFalseQuestion,
  WorkoutQuestion,
} from "@/data/questions";
import {
  AwardIcon,
  CalculatorIcon,
  CheckCircleIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ClockIcon,
  FlagIcon,
  RotateCcwIcon,
  XCircleIcon,
} from "./Icons";

export interface ChapterQuizState {
  answers: Record<string, string | number | boolean>;
  checkedTextIds: Record<string, boolean>;
  flaggedIds: string[];
  mode: "practice" | "exam";
  examSubmitted: boolean;
}

interface QuizEngineProps {
  chapterId: ChapterId;
  chapterTitle: string;
  hasCalculations: boolean;
  questions: QuizQuestion[];
  state: ChapterQuizState;
  onUpdateState: (
    updater: (prev: ChapterQuizState) => ChapterQuizState,
  ) => void;
  onReset: () => void;
}

function isTextType(t: QuestionType): boolean {
  return t === "fill" || t === "workout";
}

function isQuestionAnswered(
  q: QuizQuestion,
  ans: string | number | boolean | undefined,
): boolean {
  if (ans === undefined) return false;
  if (isTextType(q.type))
    return typeof ans === "string" && ans.trim().length > 0;
  return true;
}

function isQuestionCorrect(
  q: QuizQuestion,
  ans: string | number | boolean | undefined,
): boolean {
  if (!isQuestionAnswered(q, ans)) return false;
  if (q.type === "tf") return ans === (q as TrueFalseQuestion).answer;
  if (q.type === "mcq") return ans === (q as McqQuestion).correctIndex;
  if (q.type === "fill")
    return isFillBlankCorrect(q as FillBlankQuestion, String(ans));
  return isWorkoutCorrect(q as WorkoutQuestion, String(ans));
}

export function QuizEngine({
  chapterId,
  chapterTitle,
  hasCalculations,
  questions,
  state,
  onUpdateState,
  onReset,
}: QuizEngineProps) {
  const [typeFilter, setTypeFilter] = useState<"all" | QuestionType>("all");
  const [statusFilter, setStatusFilter] = useState<
    "all" | "unanswered" | "incorrect" | "flagged"
  >("all");
  const [viewMode, setViewMode] = useState<"focus" | "list">("focus");
  const [focusIndex, setFocusIndex] = useState(0);
  const [textDrafts, setTextDrafts] = useState<Record<string, string>>({});
  const [openSteps, setOpenSteps] = useState<Record<string, boolean>>({});
  const [confirmReset, setConfirmReset] = useState(false);
  const [showMobilePalette, setShowMobilePalette] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  useEffect(() => {
    const initial: Record<string, string> = {};
    for (const q of questions) {
      if (isTextType(q.type) && typeof state.answers[q.id] === "string") {
        initial[q.id] = state.answers[q.id] as string;
      }
    }
    setTextDrafts(initial);
    setOpenSteps({});
    setFocusIndex(0);
    setTypeFilter("all");
    setStatusFilter("all");
    setConfirmReset(false);
    setShowMobilePalette(false);
    setElapsedSeconds(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chapterId]);

  useEffect(() => {
    if (state.mode !== "exam" || state.examSubmitted) return;
    const timer = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [state.mode, state.examSubmitted]);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60)
      .toString()
      .padStart(2, "0");
    const s = (secs % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  const summary = useMemo(() => {
    const byType = {
      tf: { total: 0, answered: 0, correct: 0 },
      mcq: { total: 0, answered: 0, correct: 0 },
      fill: { total: 0, answered: 0, correct: 0 },
      workout: { total: 0, answered: 0, correct: 0 },
    };

    for (const q of questions) {
      byType[q.type].total += 1;
      const ans = state.answers[q.id];
      const answered = isQuestionAnswered(q, ans);
      const revealed =
        state.mode === "exam"
          ? state.examSubmitted
          : isTextType(q.type)
            ? Boolean(state.checkedTextIds[q.id])
            : answered;

      if (answered) {
        byType[q.type].answered += 1;
        if (revealed && isQuestionCorrect(q, ans)) {
          byType[q.type].correct += 1;
        }
      }
    }

    const totalQuestions = questions.length;
    const totalAnswered =
      byType.tf.answered +
      byType.mcq.answered +
      byType.fill.answered +
      byType.workout.answered;
    const totalCorrect =
      byType.tf.correct +
      byType.mcq.correct +
      byType.fill.correct +
      byType.workout.correct;
    return { byType, totalQuestions, totalAnswered, totalCorrect };
  }, [questions, state]);

  const filteredQuestions = useMemo(() => {
    return questions.filter((q) => {
      if (typeFilter !== "all" && q.type !== typeFilter) return false;

      const ans = state.answers[q.id];
      const answered = isQuestionAnswered(q, ans);
      const isRevealed =
        state.mode === "exam"
          ? state.examSubmitted
          : isTextType(q.type)
            ? Boolean(state.checkedTextIds[q.id])
            : answered;

      if (statusFilter === "unanswered") return !answered;
      if (statusFilter === "flagged") return state.flaggedIds.includes(q.id);
      if (statusFilter === "incorrect") {
        return isRevealed && answered && !isQuestionCorrect(q, ans);
      }
      return true;
    });
  }, [questions, typeFilter, statusFilter, state]);

  useEffect(() => {
    if (focusIndex >= filteredQuestions.length) {
      setFocusIndex(Math.max(0, filteredQuestions.length - 1));
    }
  }, [filteredQuestions.length, focusIndex]);

  const handleSelectTfOrMcq = (q: QuizQuestion, value: boolean | number) => {
    if (state.mode === "exam" && state.examSubmitted) return;
    onUpdateState((prev) => ({
      ...prev,
      answers: { ...prev.answers, [q.id]: value },
    }));
  };

  const handleTextDraftChange = (qId: string, val: string) => {
    if (state.mode === "exam" && state.examSubmitted) return;
    setTextDrafts((prev) => ({ ...prev, [qId]: val }));
    if (state.mode === "exam") {
      onUpdateState((prev) => ({
        ...prev,
        answers: { ...prev.answers, [qId]: val },
      }));
    } else {
      onUpdateState((prev) => ({
        ...prev,
        answers: { ...prev.answers, [qId]: val },
        checkedTextIds: { ...prev.checkedTextIds, [qId]: false },
      }));
    }
  };

  const handleCheckText = (qId: string) => {
    const val = textDrafts[qId] ?? "";
    if (!val.trim()) return;
    onUpdateState((prev) => ({
      ...prev,
      answers: { ...prev.answers, [qId]: val },
      checkedTextIds: { ...prev.checkedTextIds, [qId]: true },
    }));
  };

  const handleRevealText = (qId: string) => {
    setTextDrafts((prev) => ({ ...prev, [qId]: prev[qId] ?? "" }));
    setOpenSteps((prev) => ({ ...prev, [qId]: true }));
    onUpdateState((prev) => ({
      ...prev,
      answers: { ...prev.answers, [qId]: prev.answers[qId] ?? "" },
      checkedTextIds: { ...prev.checkedTextIds, [qId]: true },
    }));
  };

  const handleToggleFlag = (qId: string) => {
    onUpdateState((prev) => {
      const exists = prev.flaggedIds.includes(qId);
      return {
        ...prev,
        flaggedIds: exists
          ? prev.flaggedIds.filter((id) => id !== qId)
          : [...prev.flaggedIds, qId],
      };
    });
  };

  const handleSwitchMode = (newMode: "practice" | "exam") => {
    if (newMode === state.mode) return;
    if (newMode === "exam") {
      setElapsedSeconds(0);
    }
    onUpdateState((prev) => ({
      ...prev,
      mode: newMode,
      examSubmitted: false,
    }));
  };

  const handleSubmitExam = () => {
    onUpdateState((prev) => ({
      ...prev,
      answers: { ...prev.answers, ...textDrafts },
      examSubmitted: true,
    }));
  };

  const renderPaletteGrid = () => (
    <div className="grid grid-cols-8 sm:grid-cols-10 lg:grid-cols-8 gap-1.5 max-h-72 overflow-y-auto pr-1">
      {filteredQuestions.map((q, idx) => {
        const ans = state.answers[q.id];
        const answered = isQuestionAnswered(q, ans);
        const isRevealed =
          state.mode === "exam"
            ? state.examSubmitted
            : isTextType(q.type)
              ? Boolean(state.checkedTextIds[q.id])
              : answered;
        const correct = isRevealed && isQuestionCorrect(q, ans);
        const isFlagged = state.flaggedIds.includes(q.id);
        const isCurrent = idx === focusIndex;

        let cellClass =
          "bg-neutral-100 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 border-transparent hover:border-neutral-300 dark:hover:border-neutral-700";
        if (isRevealed) {
          cellClass = correct
            ? "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800"
            : "bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border-rose-300 dark:border-rose-800";
        } else if (answered) {
          cellClass =
            "bg-neutral-950 dark:bg-white text-white dark:text-black border-neutral-950 dark:border-white";
        }

        return (
          <button
            key={q.id}
            type="button"
            onClick={() => {
              setFocusIndex(idx);
              setShowMobilePalette(false);
            }}
            className={`relative h-8 rounded-lg text-xs font-mono font-bold border transition-all ${cellClass} ${
              isCurrent
                ? "ring-2 ring-neutral-950 dark:ring-white ring-offset-1 ring-offset-white dark:ring-offset-black"
                : ""
            }`}
          >
            {idx + 1}
            {isFlagged && (
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-amber-500" />
            )}
          </button>
        );
      })}
    </div>
  );

  const renderQuestionCard = (q: QuizQuestion, displayIndex: number) => {
    const ans = state.answers[q.id];
    const answered = isQuestionAnswered(q, ans);
    const isFlagged = state.flaggedIds.includes(q.id);
    const isRevealed =
      state.mode === "exam"
        ? state.examSubmitted
        : isTextType(q.type)
          ? Boolean(state.checkedTextIds[q.id])
          : answered;
    const correct = isRevealed ? isQuestionCorrect(q, ans) : false;

    const typeLabel =
      q.type === "tf"
        ? "True / False"
        : q.type === "mcq"
          ? "Multiple Choice"
          : q.type === "fill"
            ? "Fill in the Blank"
            : "Calculation / Workout";

    const stepsExpanded = Boolean(openSteps[q.id]);

    return (
      <div
        key={q.id}
        className={`rounded-2xl border p-5 sm:p-6 transition-all bg-white dark:bg-neutral-950 animate-card-enter ${
          isRevealed
            ? correct
              ? "border-emerald-400 dark:border-emerald-700"
              : "border-rose-400 dark:border-rose-700"
            : "border-neutral-200 dark:border-neutral-800"
        }`}
      >
        {/* Top Metadata Row */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-md bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-950 dark:text-white font-mono text-xs font-bold">
              Q{displayIndex + 1}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300">
              {q.type === "workout" && <CalculatorIcon className="w-3 h-3" />}
              {typeLabel}
            </span>
            <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
              {q.topic}
            </span>
          </div>

          <button
            type="button"
            onClick={() => handleToggleFlag(q.id)}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors ${
              isFlagged
                ? "bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-800 text-amber-700 dark:text-amber-300"
                : "border-neutral-200 dark:border-neutral-800 text-neutral-500 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-900"
            }`}
          >
            <FlagIcon className="w-3.5 h-3.5" filled={isFlagged} />
            <span>{isFlagged ? "Flagged" : "Flag"}</span>
          </button>
        </div>

        {/* Question Prompt */}
        <h3 className="text-base sm:text-[17px] font-semibold text-neutral-950 dark:text-white leading-relaxed mb-5">
          {q.question}
        </h3>

        {/* T/F Controls */}
        {q.type === "tf" && (
          <div className="grid grid-cols-2 gap-3">
            {[true, false].map((val) => {
              const isSelected = ans === val;
              const isActualAnswer = (q as TrueFalseQuestion).answer === val;

              let btnStyle =
                "border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black hover:border-neutral-400 dark:hover:border-neutral-600 text-neutral-900 dark:text-neutral-100";
              if (isRevealed) {
                if (isActualAnswer) {
                  btnStyle =
                    "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200";
                } else if (isSelected && !isActualAnswer) {
                  btnStyle =
                    "border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200";
                } else {
                  btnStyle =
                    "border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 text-neutral-400 dark:text-neutral-600";
                }
              } else if (isSelected) {
                btnStyle =
                  "border-neutral-950 dark:border-white bg-neutral-950 dark:bg-white text-white dark:text-black";
              }

              return (
                <button
                  key={String(val)}
                  type="button"
                  onClick={() => handleSelectTfOrMcq(q, val)}
                  className={`flex items-center justify-between px-4 py-3.5 rounded-xl border text-sm sm:text-base font-semibold transition-all active:scale-[0.99] ${btnStyle}`}
                >
                  <span>{val ? "True" : "False"}</span>
                  {isRevealed && isActualAnswer && (
                    <CheckCircleIcon className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  )}
                  {isRevealed && isSelected && !isActualAnswer && (
                    <XCircleIcon className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* MCQ Controls */}
        {q.type === "mcq" && (
          <div className="space-y-2.5">
            {(q as McqQuestion).options.map((opt, idx) => {
              const letter = String.fromCharCode(65 + idx);
              const isSelected = ans === idx;
              const isActualAnswer = (q as McqQuestion).correctIndex === idx;

              let optStyle =
                "border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black hover:border-neutral-400 dark:hover:border-neutral-600 text-neutral-900 dark:text-neutral-100";
              if (isRevealed) {
                if (isActualAnswer) {
                  optStyle =
                    "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100";
                } else if (isSelected && !isActualAnswer) {
                  optStyle =
                    "border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-950 dark:text-rose-100";
                } else {
                  optStyle =
                    "border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-950 text-neutral-400 dark:text-neutral-600";
                }
              } else if (isSelected) {
                optStyle =
                  "border-neutral-950 dark:border-white bg-neutral-950 dark:bg-white text-white dark:text-black";
              }

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectTfOrMcq(q, idx)}
                  className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl border text-left text-sm transition-all active:scale-[0.995] ${optStyle}`}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`inline-flex items-center justify-center w-6 h-6 rounded-md text-xs font-mono font-bold shrink-0 mt-0.5 ${
                        isRevealed && isActualAnswer
                          ? "bg-emerald-600 text-white"
                          : isRevealed && isSelected && !isActualAnswer
                            ? "bg-rose-600 text-white"
                            : isSelected
                              ? "bg-white/20 dark:bg-black/15 text-current"
                              : "bg-neutral-100 dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-800"
                      }`}
                    >
                      {letter}
                    </span>
                    <span className="leading-snug">{opt}</span>
                  </div>
                  {isRevealed && isActualAnswer && (
                    <CheckCircleIcon className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  )}
                  {isRevealed && isSelected && !isActualAnswer && (
                    <XCircleIcon className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* Fill-in-the-Blank Controls */}
        {q.type === "fill" && (
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={textDrafts[q.id] ?? ""}
                disabled={state.mode === "exam" && state.examSubmitted}
                onChange={(e) => handleTextDraftChange(q.id, e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && state.mode === "practice") {
                    handleCheckText(q.id);
                  }
                }}
                placeholder="Type your answer here..."
                className={`flex-1 px-4 py-3 rounded-xl border text-sm bg-white dark:bg-black text-neutral-950 dark:text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-950 dark:focus:ring-white ${
                  isRevealed
                    ? correct
                      ? "border-emerald-500"
                      : "border-rose-500"
                    : "border-neutral-200 dark:border-neutral-800"
                }`}
              />
              {state.mode === "practice" && (
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => handleCheckText(q.id)}
                    disabled={!(textDrafts[q.id] ?? "").trim()}
                    className="px-4 py-2.5 rounded-xl bg-neutral-950 dark:bg-white text-white dark:text-black hover:bg-neutral-800 dark:hover:bg-neutral-200 disabled:opacity-40 text-sm font-semibold transition-colors"
                  >
                    Check
                  </button>
                  {!isRevealed && (
                    <button
                      type="button"
                      onClick={() => handleRevealText(q.id)}
                      className="px-3 py-2.5 rounded-xl border border-neutral-200 dark:border-neutral-800 text-xs font-semibold text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors"
                    >
                      Reveal
                    </button>
                  )}
                </div>
              )}
            </div>

            {isRevealed && (
              <div className="text-xs sm:text-sm px-3.5 py-2.5 rounded-xl bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-800 dark:text-neutral-200 flex flex-wrap items-center gap-2">
                <span className="font-semibold text-neutral-500 dark:text-neutral-400">
                  Correct Answer:
                </span>
                <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400">
                  {(q as FillBlankQuestion).answer}
                </span>
              </div>
            )}
          </div>
        )}

        {/* Calculation / Workout Controls */}
        {q.type === "workout" && (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400">
              <span className="font-semibold text-neutral-800 dark:text-neutral-200">
                {(q as WorkoutQuestion).answerLabel}
              </span>
              {(q as WorkoutQuestion).promptHint && (
                <span className="font-mono text-[11px] bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 px-2 py-0.5 rounded">
                  {(q as WorkoutQuestion).promptHint}
                </span>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={textDrafts[q.id] ?? ""}
                disabled={state.mode === "exam" && state.examSubmitted}
                onChange={(e) => handleTextDraftChange(q.id, e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && state.mode === "practice") {
                    handleCheckText(q.id);
                  }
                }}
                placeholder={
                  (q as WorkoutQuestion).promptHint ||
                  "Enter final computed result..."
                }
                className={`flex-1 px-4 py-3 rounded-xl border font-mono text-sm bg-white dark:bg-black text-neutral-950 dark:text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-950 dark:focus:ring-white ${
                  isRevealed
                    ? correct
                      ? "border-emerald-500"
                      : "border-rose-500"
                    : "border-neutral-200 dark:border-neutral-800"
                }`}
              />
              {state.mode === "practice" && (
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => handleCheckText(q.id)}
                    disabled={!(textDrafts[q.id] ?? "").trim()}
                    className="px-4 py-2.5 rounded-xl bg-neutral-950 dark:bg-white text-white dark:text-black hover:bg-neutral-800 dark:hover:bg-neutral-200 disabled:opacity-40 text-sm font-semibold transition-colors"
                  >
                    Check
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (!isRevealed) {
                        handleRevealText(q.id);
                      } else {
                        setOpenSteps((prev) => ({
                          ...prev,
                          [q.id]: !prev[q.id],
                        }));
                      }
                    }}
                    className="inline-flex items-center gap-1 px-3 py-2.5 rounded-xl border border-neutral-200 dark:border-neutral-800 text-xs font-semibold text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors"
                  >
                    <span>
                      {isRevealed && stepsExpanded
                        ? "Hide Steps"
                        : "Step-by-Step"}
                    </span>
                    <ChevronDownIcon
                      className={`w-3.5 h-3.5 transition-transform ${
                        stepsExpanded ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>
              )}
            </div>

            {isRevealed && (
              <div className="space-y-2.5">
                <div className="text-xs sm:text-sm px-3.5 py-2.5 rounded-xl bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-800 dark:text-neutral-200 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-neutral-500 dark:text-neutral-400">
                      Final Answer:
                    </span>
                    <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400">
                      {(q as WorkoutQuestion).answer}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setOpenSteps((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                    }
                    className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-950 dark:text-white underline underline-offset-4"
                  >
                    <span>
                      {stepsExpanded
                        ? "Hide Derivation"
                        : "Show Step-by-Step Derivation"}
                    </span>
                    <ChevronDownIcon
                      className={`w-3.5 h-3.5 transition-transform ${
                        stepsExpanded ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>

                {stepsExpanded && (
                  <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-black p-4 space-y-1.5">
                    <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-1">
                      Step-by-Step Solution
                    </div>
                    {(q as WorkoutQuestion).steps.map((st, sIdx) => (
                      <div
                        key={sIdx}
                        className="flex items-start gap-2 text-xs sm:text-sm font-mono text-neutral-900 dark:text-neutral-100"
                      >
                        <span className="text-neutral-400 dark:text-neutral-500 font-bold shrink-0">
                          {sIdx + 1}.
                        </span>
                        <span>{st}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Explanation Box */}
        {isRevealed && (
          <div
            className={`mt-4 p-4 rounded-xl border text-xs sm:text-sm leading-relaxed ${
              correct
                ? "bg-emerald-50/70 dark:bg-emerald-950/25 border-emerald-200 dark:border-emerald-900/70 text-emerald-950 dark:text-emerald-100"
                : "bg-rose-50/70 dark:bg-rose-950/25 border-rose-200 dark:border-rose-900/70 text-rose-950 dark:text-rose-100"
            }`}
          >
            <div className="font-bold mb-1 flex items-center gap-1.5">
              {correct ? (
                <>
                  <CheckCircleIcon className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>Correct</span>
                </>
              ) : (
                <>
                  <XCircleIcon className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                  <span>{answered ? "Incorrect" : "Not Answered"}</span>
                </>
              )}
            </div>
            <p className="opacity-90">{q.explanation}</p>
          </div>
        )}
      </div>
    );
  };

  const typeTabs: { key: "all" | QuestionType; label: string }[] = [
    { key: "all", label: `All (${summary.totalQuestions})` },
    { key: "tf", label: `T/F (${summary.byType.tf.total})` },
    { key: "mcq", label: `MCQ (${summary.byType.mcq.total})` },
    { key: "fill", label: `Fill (${summary.byType.fill.total})` },
  ];
  if (hasCalculations) {
    typeTabs.push({
      key: "workout",
      label: `Workout (${summary.byType.workout.total})`,
    });
  }

  const progressPct =
    summary.totalQuestions > 0
      ? Math.round((summary.totalAnswered / summary.totalQuestions) * 100)
      : 0;

  return (
    <div className="space-y-5">
      {/* Compact Workspace Toolbar */}
      <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
              Chapter 0{chapterId} • Question Bank
            </span>
            <h1 className="text-lg sm:text-2xl font-extrabold text-neutral-950 dark:text-white tracking-tight">
              {chapterTitle}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-lg p-0.5 bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
              <button
                type="button"
                onClick={() => handleSwitchMode("practice")}
                className={`px-2.5 sm:px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                  state.mode === "practice"
                    ? "bg-white dark:bg-black text-neutral-950 dark:text-white shadow-sm"
                    : "text-neutral-600 dark:text-neutral-400"
                }`}
              >
                Practice
              </button>
              <button
                type="button"
                onClick={() => handleSwitchMode("exam")}
                className={`px-2.5 sm:px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                  state.mode === "exam"
                    ? "bg-white dark:bg-black text-neutral-950 dark:text-white shadow-sm"
                    : "text-neutral-600 dark:text-neutral-400"
                }`}
              >
                Exam
              </button>
            </div>

            <div className="inline-flex rounded-lg p-0.5 bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
              <button
                type="button"
                onClick={() => setViewMode("focus")}
                className={`px-2.5 py-1.5 rounded-md text-xs font-semibold transition-all ${
                  viewMode === "focus"
                    ? "bg-white dark:bg-black text-neutral-950 dark:text-white shadow-sm"
                    : "text-neutral-600 dark:text-neutral-400"
                }`}
              >
                1-by-1
              </button>
              <button
                type="button"
                onClick={() => setViewMode("list")}
                className={`px-2.5 py-1.5 rounded-md text-xs font-semibold transition-all ${
                  viewMode === "list"
                    ? "bg-white dark:bg-black text-neutral-950 dark:text-white shadow-sm"
                    : "text-neutral-600 dark:text-neutral-400"
                }`}
              >
                List
              </button>
            </div>

            {confirmReset ? (
              <div className="inline-flex items-center gap-1.5 bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 rounded-lg px-2.5 py-1.5">
                <button
                  type="button"
                  onClick={() => {
                    onReset();
                    setTextDrafts({});
                    setOpenSteps({});
                    setConfirmReset(false);
                    setElapsedSeconds(0);
                  }}
                  className="text-xs font-bold text-rose-700 dark:text-rose-300 hover:underline"
                >
                  Confirm
                </button>
                <span className="text-neutral-400">|</span>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="text-xs text-neutral-600 dark:text-neutral-400"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-800 text-xs font-semibold text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors"
              >
                <RotateCcwIcon className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Question Type Pills + Status Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-neutral-200 dark:border-neutral-800">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            {typeTabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => {
                  setTypeFilter(tab.key);
                  setFocusIndex(0);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap border transition-all ${
                  typeFilter === tab.key
                    ? "bg-neutral-950 dark:bg-white border-neutral-950 dark:border-white text-white dark:text-black"
                    : "bg-neutral-50 dark:bg-black border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
            {(["all", "unanswered", "incorrect", "flagged"] as const).map(
              (st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => {
                    setStatusFilter(st);
                    setFocusIndex(0);
                  }}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium capitalize whitespace-nowrap transition-colors ${
                    statusFilter === st
                      ? "bg-neutral-200 dark:bg-neutral-800 text-neutral-950 dark:text-white font-semibold"
                      : "text-neutral-500 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white"
                  }`}
                >
                  {st}
                </button>
              ),
            )}
          </div>
        </div>

        {/* Clean Progress Bar + Score Row */}
        {state.mode === "exam" ? (
          <div className="rounded-xl bg-neutral-50 dark:bg-black border border-neutral-200 dark:border-neutral-800 p-3.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-4 text-xs sm:text-sm">
              <span className="inline-flex items-center gap-1.5 font-mono font-semibold text-neutral-900 dark:text-white">
                <ClockIcon className="w-4 h-4" />
                {formatTime(elapsedSeconds)}
              </span>
              <span className="text-neutral-600 dark:text-neutral-400 tabular-nums">
                Answered{" "}
                <strong className="text-neutral-950 dark:text-white">
                  {summary.totalAnswered}
                </strong>{" "}
                / {summary.totalQuestions}
              </span>
            </div>
            {!state.examSubmitted ? (
              <button
                type="button"
                onClick={handleSubmitExam}
                className="px-4 py-2 rounded-xl bg-neutral-950 dark:bg-white text-white dark:text-black hover:bg-neutral-800 dark:hover:bg-neutral-200 text-xs sm:text-sm font-bold transition-colors"
              >
                Submit &amp; Grade Exam
              </button>
            ) : (
              <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-emerald-700 dark:text-emerald-400">
                <AwardIcon className="w-5 h-5" />
                <span>
                  Score: {summary.totalCorrect}/{summary.totalQuestions} (
                  {Math.round(
                    (summary.totalCorrect / summary.totalQuestions) * 100,
                  )}
                  %)
                </span>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-600 dark:text-neutral-400 tabular-nums">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <span>
                  Score:{" "}
                  <strong className="text-neutral-950 dark:text-white">
                    {summary.totalCorrect}/{summary.totalAnswered}
                  </strong>
                </span>
                <span>
                  T/F {summary.byType.tf.correct}/{summary.byType.tf.total}
                </span>
                <span>
                  MCQ {summary.byType.mcq.correct}/{summary.byType.mcq.total}
                </span>
                <span>
                  Fill {summary.byType.fill.correct}/{summary.byType.fill.total}
                </span>
                {hasCalculations && (
                  <span>
                    Workout {summary.byType.workout.correct}/
                    {summary.byType.workout.total}
                  </span>
                )}
              </div>
              <span className="font-mono font-semibold text-neutral-900 dark:text-white">
                {progressPct}% complete
              </span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-neutral-100 dark:bg-neutral-900 overflow-hidden">
              <div
                className="h-full rounded-full bg-neutral-950 dark:bg-white transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Exam Submitted Scorecard */}
      {state.mode === "exam" && state.examSubmitted && (
        <div className="rounded-2xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-950/20 p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <div>
              <h2 className="text-lg font-extrabold text-neutral-950 dark:text-white">
                Exam Results — Chapter {chapterId}
              </h2>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
                Completed in {formatTime(elapsedSeconds)}. Filter by
                &ldquo;Incorrect&rdquo; above to review mistakes.
              </p>
            </div>
            <div className="text-2xl sm:text-3xl font-mono font-extrabold text-emerald-700 dark:text-emerald-400">
              {Math.round(
                (summary.totalCorrect / summary.totalQuestions) * 100,
              )}
              %
            </div>
          </div>
          <div
            className={`grid grid-cols-2 ${
              hasCalculations ? "sm:grid-cols-4" : "sm:grid-cols-3"
            } gap-3 text-xs sm:text-sm`}
          >
            <div className="rounded-xl bg-white dark:bg-black border border-neutral-200 dark:border-neutral-800 p-3">
              <div className="text-neutral-500 dark:text-neutral-400">
                True / False
              </div>
              <div className="font-mono font-bold text-neutral-950 dark:text-white text-base">
                {summary.byType.tf.correct}/{summary.byType.tf.total}
              </div>
            </div>
            <div className="rounded-xl bg-white dark:bg-black border border-neutral-200 dark:border-neutral-800 p-3">
              <div className="text-neutral-500 dark:text-neutral-400">
                Multiple Choice
              </div>
              <div className="font-mono font-bold text-neutral-950 dark:text-white text-base">
                {summary.byType.mcq.correct}/{summary.byType.mcq.total}
              </div>
            </div>
            <div className="rounded-xl bg-white dark:bg-black border border-neutral-200 dark:border-neutral-800 p-3">
              <div className="text-neutral-500 dark:text-neutral-400">
                Fill in Blank
              </div>
              <div className="font-mono font-bold text-neutral-950 dark:text-white text-base">
                {summary.byType.fill.correct}/{summary.byType.fill.total}
              </div>
            </div>
            {hasCalculations && (
              <div className="rounded-xl bg-white dark:bg-black border border-neutral-200 dark:border-neutral-800 p-3">
                <div className="text-neutral-500 dark:text-neutral-400">
                  Workouts
                </div>
                <div className="font-mono font-bold text-neutral-950 dark:text-white text-base">
                  {summary.byType.workout.correct}/
                  {summary.byType.workout.total}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Main Question Area */}
      {filteredQuestions.length === 0 ? (
        <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 p-10 text-center">
          <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-3">
            No questions match the current filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setTypeFilter("all");
              setStatusFilter("all");
            }}
            className="px-4 py-2 rounded-xl bg-neutral-950 dark:bg-white text-white dark:text-black text-xs font-semibold"
          >
            Show All {summary.totalQuestions} Questions
          </button>
        </div>
      ) : viewMode === "focus" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-8 space-y-4">
            <div className="lg:hidden">
              <button
                type="button"
                onClick={() => setShowMobilePalette((v) => !v)}
                className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 text-xs font-semibold text-neutral-700 dark:text-neutral-200"
              >
                <span>
                  Question {focusIndex + 1} of {filteredQuestions.length}
                </span>
                <span className="inline-flex items-center gap-1">
                  Jump
                  <ChevronDownIcon
                    className={`w-3.5 h-3.5 transition-transform ${
                      showMobilePalette ? "rotate-180" : ""
                    }`}
                  />
                </span>
              </button>
              {showMobilePalette && (
                <div className="mt-2 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 p-3">
                  {renderPaletteGrid()}
                </div>
              )}
            </div>

            {renderQuestionCard(filteredQuestions[focusIndex], focusIndex)}

            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                disabled={focusIndex === 0}
                onClick={() => setFocusIndex((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 text-sm font-semibold text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-900 disabled:opacity-40 transition-colors"
              >
                <ChevronLeftIcon className="w-4 h-4" />
                <span>Previous</span>
              </button>

              <span className="text-xs font-mono text-neutral-500 dark:text-neutral-400">
                {focusIndex + 1} / {filteredQuestions.length}
              </span>

              <button
                type="button"
                disabled={focusIndex >= filteredQuestions.length - 1}
                onClick={() =>
                  setFocusIndex((i) =>
                    Math.min(filteredQuestions.length - 1, i + 1),
                  )
                }
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-neutral-950 dark:bg-white text-white dark:text-black hover:bg-neutral-800 dark:hover:bg-neutral-200 disabled:opacity-40 text-sm font-semibold transition-colors"
              >
                <span>Next</span>
                <ChevronRightIcon className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Desktop Question Palette */}
          <aside className="hidden lg:block lg:col-span-4 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 p-4 lg:sticky lg:top-28">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-neutral-950 dark:text-white">
                Question Navigator
              </h3>
              <span className="text-xs font-mono text-neutral-500 dark:text-neutral-400">
                {filteredQuestions.length} shown
              </span>
            </div>

            {renderPaletteGrid()}

            <div className="mt-4 pt-3 border-t border-neutral-200 dark:border-neutral-800 flex flex-wrap gap-3 text-[11px] text-neutral-500 dark:text-neutral-400">
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded bg-emerald-500" /> Correct
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded bg-rose-500" /> Incorrect
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded bg-neutral-950 dark:bg-white" />{" "}
                Answered
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-amber-500" /> Flagged
              </span>
            </div>
          </aside>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredQuestions.map((q, idx) => renderQuestionCard(q, idx))}
        </div>
      )}
    </div>
  );
}
