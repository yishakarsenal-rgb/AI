'use client';

import React, { useEffect, useMemo, useState } from 'react';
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
} from '@/data/questions';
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
} from './Icons';

export interface ChapterQuizState {
  answers: Record<string, string | number | boolean>;
  checkedTextIds: Record<string, boolean>;
  flaggedIds: string[];
  mode: 'practice' | 'exam';
  examSubmitted: boolean;
}

interface QuizEngineProps {
  chapterId: ChapterId;
  chapterTitle: string;
  hasCalculations: boolean;
  questions: QuizQuestion[];
  state: ChapterQuizState;
  onUpdateState: (updater: (prev: ChapterQuizState) => ChapterQuizState) => void;
  onReset: () => void;
}

function isTextType(t: QuestionType): boolean {
  return t === 'fill' || t === 'workout';
}

function isQuestionAnswered(q: QuizQuestion, ans: string | number | boolean | undefined): boolean {
  if (ans === undefined) return false;
  if (isTextType(q.type)) return typeof ans === 'string' && ans.trim().length > 0;
  return true;
}

function isQuestionCorrect(q: QuizQuestion, ans: string | number | boolean | undefined): boolean {
  if (!isQuestionAnswered(q, ans)) return false;
  if (q.type === 'tf') return ans === (q as TrueFalseQuestion).answer;
  if (q.type === 'mcq') return ans === (q as McqQuestion).correctIndex;
  if (q.type === 'fill') return isFillBlankCorrect(q as FillBlankQuestion, String(ans));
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
  const [typeFilter, setTypeFilter] = useState<'all' | QuestionType>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'unanswered' | 'incorrect' | 'flagged'>(
    'all'
  );
  const [viewMode, setViewMode] = useState<'focus' | 'list'>('focus');
  const [focusIndex, setFocusIndex] = useState(0);
  const [textDrafts, setTextDrafts] = useState<Record<string, string>>({});
  const [openSteps, setOpenSteps] = useState<Record<string, boolean>>({});
  const [confirmReset, setConfirmReset] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  useEffect(() => {
    const initial: Record<string, string> = {};
    for (const q of questions) {
      if (isTextType(q.type) && typeof state.answers[q.id] === 'string') {
        initial[q.id] = state.answers[q.id] as string;
      }
    }
    setTextDrafts(initial);
    setOpenSteps({});
    setFocusIndex(0);
    setTypeFilter('all');
    setStatusFilter('all');
    setConfirmReset(false);
    setElapsedSeconds(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chapterId]);

  useEffect(() => {
    if (state.mode !== 'exam' || state.examSubmitted) return;
    const timer = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [state.mode, state.examSubmitted]);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60)
      .toString()
      .padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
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
        state.mode === 'exam'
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
      byType.tf.answered + byType.mcq.answered + byType.fill.answered + byType.workout.answered;
    const totalCorrect =
      byType.tf.correct + byType.mcq.correct + byType.fill.correct + byType.workout.correct;
    return { byType, totalQuestions, totalAnswered, totalCorrect };
  }, [questions, state]);

  const filteredQuestions = useMemo(() => {
    return questions.filter((q) => {
      if (typeFilter !== 'all' && q.type !== typeFilter) return false;

      const ans = state.answers[q.id];
      const answered = isQuestionAnswered(q, ans);
      const isRevealed =
        state.mode === 'exam'
          ? state.examSubmitted
          : isTextType(q.type)
          ? Boolean(state.checkedTextIds[q.id])
          : answered;

      if (statusFilter === 'unanswered') return !answered;
      if (statusFilter === 'flagged') return state.flaggedIds.includes(q.id);
      if (statusFilter === 'incorrect') {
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
    if (state.mode === 'exam' && state.examSubmitted) return;
    onUpdateState((prev) => ({
      ...prev,
      answers: { ...prev.answers, [q.id]: value },
    }));
  };

  const handleTextDraftChange = (qId: string, val: string) => {
    if (state.mode === 'exam' && state.examSubmitted) return;
    setTextDrafts((prev) => ({ ...prev, [qId]: val }));
    if (state.mode === 'exam') {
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
    const val = textDrafts[qId] ?? '';
    if (!val.trim()) return;
    onUpdateState((prev) => ({
      ...prev,
      answers: { ...prev.answers, [qId]: val },
      checkedTextIds: { ...prev.checkedTextIds, [qId]: true },
    }));
  };

  const handleRevealText = (qId: string) => {
    setTextDrafts((prev) => ({ ...prev, [qId]: prev[qId] ?? '' }));
    setOpenSteps((prev) => ({ ...prev, [qId]: true }));
    onUpdateState((prev) => ({
      ...prev,
      answers: { ...prev.answers, [qId]: prev.answers[qId] ?? '' },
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

  const handleSwitchMode = (newMode: 'practice' | 'exam') => {
    if (newMode === state.mode) return;
    if (newMode === 'exam') {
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

  const renderQuestionCard = (q: QuizQuestion, displayIndex: number) => {
    const ans = state.answers[q.id];
    const answered = isQuestionAnswered(q, ans);
    const isFlagged = state.flaggedIds.includes(q.id);
    const isRevealed =
      state.mode === 'exam'
        ? state.examSubmitted
        : isTextType(q.type)
        ? Boolean(state.checkedTextIds[q.id])
        : answered;
    const correct = isRevealed ? isQuestionCorrect(q, ans) : false;

    const typeLabel =
      q.type === 'tf'
        ? 'True / False'
        : q.type === 'mcq'
        ? 'Multiple Choice'
        : q.type === 'fill'
        ? 'Fill in the Blank'
        : 'Calculation / Workout';

    const typeBadgeClass =
      q.type === 'tf'
        ? 'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/50 dark:text-sky-300 dark:border-sky-800'
        : q.type === 'mcq'
        ? 'bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-950/50 dark:text-violet-300 dark:border-violet-800'
        : q.type === 'fill'
        ? 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800'
        : 'bg-teal-50 text-teal-700 border-teal-200 dark:bg-teal-950/50 dark:text-teal-300 dark:border-teal-800';

    const stepsExpanded = Boolean(openSteps[q.id]);

    return (
      <div
        key={q.id}
        className={`rounded-2xl border p-5 sm:p-6 transition-all bg-white dark:bg-slate-900 shadow-soft animate-card-enter ${
          isRevealed
            ? correct
              ? 'border-emerald-300 dark:border-emerald-700'
              : 'border-rose-300 dark:border-rose-700'
            : 'border-slate-200/90 dark:border-slate-800'
        }`}
      >
        {/* Top Metadata Row */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-mono text-xs font-bold">
              Q{displayIndex + 1}
            </span>
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${typeBadgeClass}`}
            >
              {q.type === 'workout' && <CalculatorIcon className="w-3 h-3" />}
              {typeLabel}
            </span>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {q.topic}
            </span>
          </div>

          <button
            type="button"
            onClick={() => handleToggleFlag(q.id)}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors ${
              isFlagged
                ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-300 dark:border-amber-700 text-amber-700 dark:text-amber-300'
                : 'border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <FlagIcon className="w-3.5 h-3.5" filled={isFlagged} />
            <span>{isFlagged ? 'Flagged' : 'Flag'}</span>
          </button>
        </div>

        {/* Question Prompt */}
        <h3 className="text-base sm:text-[17px] font-semibold text-slate-900 dark:text-white leading-relaxed mb-5">
          {q.question}
        </h3>

        {/* T/F Controls */}
        {q.type === 'tf' && (
          <div className="grid grid-cols-2 gap-3">
            {[true, false].map((val) => {
              const isSelected = ans === val;
              const isActualAnswer = (q as TrueFalseQuestion).answer === val;

              let btnStyle =
                'border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/50 hover:border-primary-400 dark:hover:border-primary-600 text-slate-800 dark:text-slate-200';
              if (isRevealed) {
                if (isActualAnswer) {
                  btnStyle =
                    'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200 ring-1 ring-emerald-500/30';
                } else if (isSelected && !isActualAnswer) {
                  btnStyle =
                    'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-900 dark:text-rose-200';
                } else {
                  btnStyle =
                    'border-slate-200 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-900/40 text-slate-400 dark:text-slate-500';
                }
              } else if (isSelected) {
                btnStyle =
                  'border-primary-500 bg-primary-50 dark:bg-primary-950/60 text-primary-900 dark:text-primary-100 ring-1 ring-primary-500/30';
              }

              return (
                <button
                  key={String(val)}
                  type="button"
                  onClick={() => handleSelectTfOrMcq(q, val)}
                  className={`flex items-center justify-between px-4 py-3.5 rounded-xl border-2 text-sm sm:text-base font-semibold transition-all active:scale-[0.99] ${btnStyle}`}
                >
                  <span>{val ? 'True' : 'False'}</span>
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
        {q.type === 'mcq' && (
          <div className="space-y-2.5">
            {(q as McqQuestion).options.map((opt, idx) => {
              const letter = String.fromCharCode(65 + idx);
              const isSelected = ans === idx;
              const isActualAnswer = (q as McqQuestion).correctIndex === idx;

              let optStyle =
                'border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/40 hover:border-primary-400 dark:hover:border-primary-600 text-slate-800 dark:text-slate-200';
              if (isRevealed) {
                if (isActualAnswer) {
                  optStyle =
                    'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-950 dark:text-emerald-100 ring-1 ring-emerald-500/30';
                } else if (isSelected && !isActualAnswer) {
                  optStyle =
                    'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-950 dark:text-rose-100';
                } else {
                  optStyle =
                    'border-slate-200 dark:border-slate-800 bg-slate-50/30 dark:bg-slate-900/30 text-slate-400 dark:text-slate-500';
                }
              } else if (isSelected) {
                optStyle =
                  'border-primary-500 bg-primary-50 dark:bg-primary-950/60 text-primary-950 dark:text-primary-100 ring-1 ring-primary-500/30';
              }

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectTfOrMcq(q, idx)}
                  className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl border-2 text-left text-sm transition-all active:scale-[0.995] ${optStyle}`}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`inline-flex items-center justify-center w-6 h-6 rounded-md text-xs font-bold shrink-0 mt-0.5 ${
                        isRevealed && isActualAnswer
                          ? 'bg-emerald-600 text-white'
                          : isRevealed && isSelected && !isActualAnswer
                          ? 'bg-rose-600 text-white'
                          : isSelected
                          ? 'bg-primary-600 text-white'
                          : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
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
        {q.type === 'fill' && (
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={textDrafts[q.id] ?? ''}
                disabled={state.mode === 'exam' && state.examSubmitted}
                onChange={(e) => handleTextDraftChange(q.id, e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && state.mode === 'practice') {
                    handleCheckText(q.id);
                  }
                }}
                placeholder="Type your answer here..."
                className={`flex-1 px-4 py-3 rounded-xl border-2 text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                  isRevealed
                    ? correct
                      ? 'border-emerald-500 bg-emerald-50/40 dark:bg-emerald-950/30'
                      : 'border-rose-500 bg-rose-50/40 dark:bg-rose-950/30'
                    : 'border-slate-200 dark:border-slate-700'
                }`}
              />
              {state.mode === 'practice' && (
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => handleCheckText(q.id)}
                    disabled={!(textDrafts[q.id] ?? '').trim()}
                    className="px-4 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 disabled:opacity-40 text-white text-sm font-semibold transition-colors"
                  >
                    Check
                  </button>
                  {!isRevealed && (
                    <button
                      type="button"
                      onClick={() => handleRevealText(q.id)}
                      className="px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    >
                      Reveal
                    </button>
                  )}
                </div>
              )}
            </div>

            {isRevealed && (
              <div className="text-xs sm:text-sm px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 text-slate-800 dark:text-slate-200 flex flex-wrap items-center gap-2">
                <span className="font-semibold text-slate-500 dark:text-slate-400">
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
        {q.type === 'workout' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span className="font-semibold text-slate-700 dark:text-slate-300">
                {(q as WorkoutQuestion).answerLabel}
              </span>
              {(q as WorkoutQuestion).promptHint && (
                <span className="font-mono text-[11px] bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-md">
                  {(q as WorkoutQuestion).promptHint}
                </span>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={textDrafts[q.id] ?? ''}
                disabled={state.mode === 'exam' && state.examSubmitted}
                onChange={(e) => handleTextDraftChange(q.id, e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && state.mode === 'practice') {
                    handleCheckText(q.id);
                  }
                }}
                placeholder={(q as WorkoutQuestion).promptHint || 'Enter final computed result...'}
                className={`flex-1 px-4 py-3 rounded-xl border-2 font-mono text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                  isRevealed
                    ? correct
                      ? 'border-emerald-500 bg-emerald-50/40 dark:bg-emerald-950/30'
                      : 'border-rose-500 bg-rose-50/40 dark:bg-rose-950/30'
                    : 'border-slate-200 dark:border-slate-700'
                }`}
              />
              {state.mode === 'practice' && (
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => handleCheckText(q.id)}
                    disabled={!(textDrafts[q.id] ?? '').trim()}
                    className="px-4 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 disabled:opacity-40 text-white text-sm font-semibold transition-colors"
                  >
                    Check
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (!isRevealed) {
                        handleRevealText(q.id);
                      } else {
                        setOpenSteps((prev) => ({ ...prev, [q.id]: !prev[q.id] }));
                      }
                    }}
                    className="inline-flex items-center gap-1 px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  >
                    <span>{isRevealed && stepsExpanded ? 'Hide Steps' : 'Step-by-Step'}</span>
                    <ChevronDownIcon
                      className={`w-3.5 h-3.5 transition-transform ${
                        stepsExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </div>
              )}
            </div>

            {isRevealed && (
              <div className="space-y-2.5">
                <div className="text-xs sm:text-sm px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 text-slate-800 dark:text-slate-200 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-slate-500 dark:text-slate-400">
                      Final Answer:
                    </span>
                    <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400">
                      {(q as WorkoutQuestion).answer}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setOpenSteps((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-primary-600 dark:text-primary-400 hover:underline"
                  >
                    <span>{stepsExpanded ? 'Hide Derivation' : 'Show Step-by-Step Derivation'}</span>
                    <ChevronDownIcon
                      className={`w-3.5 h-3.5 transition-transform ${
                        stepsExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </div>

                {stepsExpanded && (
                  <div className="rounded-xl border border-teal-200/80 dark:border-teal-800/60 bg-teal-50/50 dark:bg-teal-950/25 p-4 space-y-1.5">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 mb-1">
                      Step-by-Step Solution
                    </div>
                    {(q as WorkoutQuestion).steps.map((st, sIdx) => (
                      <div
                        key={sIdx}
                        className="flex items-start gap-2 text-xs sm:text-sm font-mono text-slate-800 dark:text-slate-200"
                      >
                        <span className="text-teal-600 dark:text-teal-400 font-bold shrink-0">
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
                ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/60 text-emerald-950 dark:text-emerald-100'
                : 'bg-rose-50/70 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800/60 text-rose-950 dark:text-rose-100'
            }`}
          >
            <div className="font-bold mb-1 flex items-center gap-1.5">
              {correct ? (
                <>
                  <CheckCircleIcon className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>Correct!</span>
                </>
              ) : (
                <>
                  <XCircleIcon className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                  <span>{answered ? 'Incorrect' : 'Not Answered'}</span>
                </>
              )}
            </div>
            <p className="opacity-90">{q.explanation}</p>
          </div>
        )}
      </div>
    );
  };

  const typeTabs: { key: 'all' | QuestionType; label: string }[] = [
    { key: 'all', label: `All (${summary.totalQuestions})` },
    { key: 'tf', label: `True / False (${summary.byType.tf.total})` },
    { key: 'mcq', label: `Multiple Choice (${summary.byType.mcq.total})` },
    { key: 'fill', label: `Fill in Blank (${summary.byType.fill.total})` },
  ];
  if (hasCalculations) {
    typeTabs.push({
      key: 'workout',
      label: `Calculation / Workout (${summary.byType.workout.total})`,
    });
  }

  return (
    <div className="space-y-5">
      {/* Top Control Panel */}
      <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-soft space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-primary-600 dark:text-primary-400">
              Chapter {chapterId} Question Bank
            </span>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {chapterTitle} — {summary.totalQuestions} Questions
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Practice vs Exam Mode */}
            <div className="inline-flex rounded-xl p-1 bg-slate-100 dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700">
              <button
                type="button"
                onClick={() => handleSwitchMode('practice')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  state.mode === 'practice'
                    ? 'bg-white dark:bg-slate-900 text-primary-700 dark:text-primary-300 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Practice (Instant)
              </button>
              <button
                type="button"
                onClick={() => handleSwitchMode('exam')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  state.mode === 'exam'
                    ? 'bg-white dark:bg-slate-900 text-primary-700 dark:text-primary-300 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Exam Simulator
              </button>
            </div>

            {/* Focus vs List View */}
            <div className="inline-flex rounded-xl p-1 bg-slate-100 dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700">
              <button
                type="button"
                onClick={() => setViewMode('focus')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  viewMode === 'focus'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                1-by-1
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  viewMode === 'list'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                All List
              </button>
            </div>

            {confirmReset ? (
              <div className="inline-flex items-center gap-1.5 bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 rounded-xl px-2.5 py-1">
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
                  Confirm Reset
                </button>
                <span className="text-slate-400">|</span>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="text-xs text-slate-600 dark:text-slate-400"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                <RotateCcwIcon className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Question Type Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
          <div className="flex flex-wrap gap-2">
            {typeTabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => {
                  setTypeFilter(tab.key);
                  setFocusIndex(0);
                }}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                  typeFilter === tab.key
                    ? 'bg-primary-600 border-primary-600 text-white shadow-sm'
                    : 'bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {(['all', 'unanswered', 'incorrect', 'flagged'] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => {
                  setStatusFilter(st);
                  setFocusIndex(0);
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold capitalize transition-colors ${
                  statusFilter === st
                    ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {/* Exam Mode Bar OR Practice Stats Bar */}
        {state.mode === 'exam' ? (
          <div className="rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 p-3.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-4 text-xs sm:text-sm">
              <span className="inline-flex items-center gap-1.5 font-mono font-semibold text-slate-700 dark:text-slate-200">
                <ClockIcon className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                {formatTime(elapsedSeconds)}
              </span>
              <span className="text-slate-600 dark:text-slate-300">
                Answered: <strong>{summary.totalAnswered}</strong> / {summary.totalQuestions}
              </span>
            </div>
            {!state.examSubmitted ? (
              <button
                type="button"
                onClick={handleSubmitExam}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold shadow-sm transition-colors"
              >
                Submit &amp; Grade Exam
              </button>
            ) : (
              <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-emerald-700 dark:text-emerald-300">
                <AwardIcon className="w-5 h-5" />
                <span>
                  Final Score: {summary.totalCorrect} / {summary.totalQuestions} (
                  {Math.round((summary.totalCorrect / summary.totalQuestions) * 100)}%)
                </span>
              </div>
            )}
          </div>
        ) : (
          <div
            className={`grid grid-cols-2 ${
              hasCalculations ? 'sm:grid-cols-5' : 'sm:grid-cols-4'
            } gap-2.5 text-xs`}
          >
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 px-3 py-2 border border-slate-200/70 dark:border-slate-700/60">
              <div className="text-slate-500 dark:text-slate-400">Overall</div>
              <div className="font-bold text-slate-900 dark:text-white text-sm">
                {summary.totalCorrect}/{summary.totalAnswered} correct
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 px-3 py-2 border border-slate-200/70 dark:border-slate-700/60">
              <div className="text-slate-500 dark:text-slate-400">True / False</div>
              <div className="font-bold text-slate-900 dark:text-white text-sm">
                {summary.byType.tf.correct}/{summary.byType.tf.total}
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 px-3 py-2 border border-slate-200/70 dark:border-slate-700/60">
              <div className="text-slate-500 dark:text-slate-400">Multiple Choice</div>
              <div className="font-bold text-slate-900 dark:text-white text-sm">
                {summary.byType.mcq.correct}/{summary.byType.mcq.total}
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 px-3 py-2 border border-slate-200/70 dark:border-slate-700/60">
              <div className="text-slate-500 dark:text-slate-400">Fill in Blank</div>
              <div className="font-bold text-slate-900 dark:text-white text-sm">
                {summary.byType.fill.correct}/{summary.byType.fill.total}
              </div>
            </div>
            {hasCalculations && (
              <div className="rounded-xl bg-teal-50/70 dark:bg-teal-950/30 px-3 py-2 border border-teal-200/70 dark:border-teal-800/60 col-span-2 sm:col-span-1">
                <div className="text-teal-700 dark:text-teal-300">Workouts</div>
                <div className="font-bold text-teal-950 dark:text-teal-100 text-sm">
                  {summary.byType.workout.correct}/{summary.byType.workout.total}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Exam Submitted Scorecard */}
      {state.mode === 'exam' && state.examSubmitted && (
        <div className="rounded-2xl border border-emerald-300 dark:border-emerald-700 bg-gradient-to-br from-emerald-50 to-white dark:from-emerald-950/30 dark:to-slate-900 p-5 sm:p-6 shadow-soft">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                Exam Results — Chapter {chapterId}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                Completed in {formatTime(elapsedSeconds)}. Filter by &ldquo;Incorrect&rdquo; above to review missed questions.
              </p>
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-emerald-700 dark:text-emerald-300">
              {Math.round((summary.totalCorrect / summary.totalQuestions) * 100)}%
            </div>
          </div>
          <div
            className={`grid grid-cols-1 ${
              hasCalculations ? 'sm:grid-cols-4' : 'sm:grid-cols-3'
            } gap-3 text-xs sm:text-sm`}
          >
            <div className="rounded-xl bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 p-3">
              <div className="text-slate-500 dark:text-slate-400">True / False</div>
              <div className="font-bold text-slate-900 dark:text-white text-base">
                {summary.byType.tf.correct} / {summary.byType.tf.total}
              </div>
            </div>
            <div className="rounded-xl bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 p-3">
              <div className="text-slate-500 dark:text-slate-400">Multiple Choice</div>
              <div className="font-bold text-slate-900 dark:text-white text-base">
                {summary.byType.mcq.correct} / {summary.byType.mcq.total}
              </div>
            </div>
            <div className="rounded-xl bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 p-3">
              <div className="text-slate-500 dark:text-slate-400">Fill in the Blank</div>
              <div className="font-bold text-slate-900 dark:text-white text-base">
                {summary.byType.fill.correct} / {summary.byType.fill.total}
              </div>
            </div>
            {hasCalculations && (
              <div className="rounded-xl bg-white/80 dark:bg-slate-900/80 border border-teal-200 dark:border-teal-800 p-3">
                <div className="text-teal-700 dark:text-teal-300">Workouts</div>
                <div className="font-bold text-slate-900 dark:text-white text-base">
                  {summary.byType.workout.correct} / {summary.byType.workout.total}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Main Question Area + Navigator */}
      {filteredQuestions.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-10 text-center">
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
            No questions match the current filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setTypeFilter('all');
              setStatusFilter('all');
            }}
            className="px-4 py-2 rounded-xl bg-primary-600 text-white text-xs font-semibold"
          >
            Show All {summary.totalQuestions} Questions
          </button>
        </div>
      ) : viewMode === 'focus' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-8 space-y-4">
            {renderQuestionCard(filteredQuestions[focusIndex], focusIndex)}

            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                disabled={focusIndex === 0}
                onClick={() => setFocusIndex((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 transition-colors"
              >
                <ChevronLeftIcon className="w-4 h-4" />
                <span>Previous</span>
              </button>

              <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                {focusIndex + 1} / {filteredQuestions.length}
              </span>

              <button
                type="button"
                disabled={focusIndex >= filteredQuestions.length - 1}
                onClick={() =>
                  setFocusIndex((i) => Math.min(filteredQuestions.length - 1, i + 1))
                }
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 disabled:opacity-40 text-white text-sm font-semibold transition-colors"
              >
                <span>Next</span>
                <ChevronRightIcon className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Question Navigator */}
          <aside className="lg:col-span-4 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-soft lg:sticky lg:top-20">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Question Navigator
              </h3>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {filteredQuestions.length} shown
              </span>
            </div>

            <div className="grid grid-cols-8 sm:grid-cols-10 lg:grid-cols-8 gap-1.5 max-h-80 overflow-y-auto pr-1">
              {filteredQuestions.map((q, idx) => {
                const ans = state.answers[q.id];
                const answered = isQuestionAnswered(q, ans);
                const isRevealed =
                  state.mode === 'exam'
                    ? state.examSubmitted
                    : isTextType(q.type)
                    ? Boolean(state.checkedTextIds[q.id])
                    : answered;
                const correct = isRevealed && isQuestionCorrect(q, ans);
                const isFlagged = state.flaggedIds.includes(q.id);
                const isCurrent = idx === focusIndex;

                let cellClass =
                  'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-transparent';
                if (isRevealed) {
                  cellClass = correct
                    ? 'bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-200 border-emerald-300 dark:border-emerald-700'
                    : 'bg-rose-100 dark:bg-rose-900/50 text-rose-800 dark:text-rose-200 border-rose-300 dark:border-rose-700';
                } else if (answered) {
                  cellClass =
                    'bg-primary-100 dark:bg-primary-900/50 text-primary-800 dark:text-primary-200 border-primary-300 dark:border-primary-700';
                }

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setFocusIndex(idx)}
                    className={`relative h-8 rounded-lg text-xs font-mono font-bold border transition-all ${cellClass} ${
                      isCurrent ? 'ring-2 ring-primary-500 ring-offset-1 dark:ring-offset-slate-900' : ''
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

            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-3 text-[11px] text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded bg-emerald-400" /> Correct
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded bg-rose-400" /> Incorrect
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded bg-primary-400" /> Answered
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
