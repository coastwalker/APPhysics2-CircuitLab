import React, { useState, useMemo } from 'react'
import {
  RotateCcw,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from 'lucide-react'
import { ALL_PRACTICE_MCQS } from '../data'
import { QuestionCard } from './QuestionCard'

interface RemediationQueueProps {
  errorBankIds: string[]
  onRetryMCQ: (
    questionId: string,
    selected: ('A' | 'B' | 'C' | 'D')[],
    isCorrect: boolean
  ) => void
  onBackToDrill: () => void
}

export const RemediationQueue: React.FC<RemediationQueueProps> = ({
  errorBankIds,
  onRetryMCQ,
  onBackToDrill,
}) => {
  // Keep recently resolved question visible until the user navigates away so they can view the Step-by-Step Guide
  const [recentlyClearedId, setRecentlyClearedId] = useState<string | null>(null)
  const [currentIdx, setCurrentIdx] = useState(0)

  const displayIds = useMemo(() => {
    if (recentlyClearedId && !errorBankIds.includes(recentlyClearedId)) {
      return [...errorBankIds, recentlyClearedId]
    }
    return errorBankIds
  }, [errorBankIds, recentlyClearedId])

  const queueQuestions = useMemo(
    () => ALL_PRACTICE_MCQS.filter((q) => displayIds.includes(q.id)),
    [displayIds]
  )

  const safeIdx = Math.min(currentIdx, Math.max(0, queueQuestions.length - 1))
  const currentQ = queueQuestions[safeIdx]

  if (queueQuestions.length === 0) {
    return (
      <div className="mx-auto max-w-2xl rounded-2xl border border-emerald-500/30 bg-[#111827] p-8 sm:p-12 text-center shadow-2xl space-y-4">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-400/40 bg-emerald-500/15 text-emerald-300">
          <Sparkles className="h-8 w-8" />
        </div>
        <h2 className="text-2xl font-extrabold text-slate-50">
          Error Bank Empty — 100% Accuracy Zone!
        </h2>
        <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
          You have zero wrong questions waiting in your Error Bank. Any question you miss in the
          Class Packet, Topic Drill, or Exam Simulator will automatically appear here so you can
          retry it later.
        </p>
        <div className="pt-2">
          <button
            onClick={onBackToDrill}
            className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-2.5 text-sm font-bold text-[#090D16] hover:bg-cyan-300 transition-colors cursor-pointer"
          >
            Go to Topic Drill
          </button>
        </div>
      </div>
    )
  }

  const navigateTo = (nextIdx: number) => {
    setRecentlyClearedId(null)
    setCurrentIdx(Math.max(0, nextIdx))
  }

  return (
    <div className="space-y-5">
      {/* Header Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-rose-500/30 bg-[#111827] p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-rose-500/40 bg-rose-500/15 text-rose-300">
            <RotateCcw className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-slate-50">Error Bank</h2>
            <p className="text-xs text-slate-400">
              Every wrong question from Topic Drill, Class Packet, and Exam Simulator lands here.
              Retry each question until your Error Bank reaches zero!
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono">
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-1.5 font-bold text-rose-300">
            <AlertCircle className="h-3.5 w-3.5" /> {errorBankIds.length} Error Question
            {errorBankIds.length === 1 ? '' : 's'}
          </span>
        </div>
      </div>

      {/* Error Bank Navigator */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#1F2937] bg-[#0D1322] px-4 py-3">
        <div className="flex flex-wrap gap-1.5">
          {queueQuestions.map((q, idx) => {
            const active = idx === safeIdx
            const clearedNow = q.id === recentlyClearedId && !errorBankIds.includes(q.id)
            return (
              <button
                key={q.id}
                onClick={() => navigateTo(idx)}
                className={`inline-flex h-7 min-w-[2.2rem] items-center justify-center gap-1 rounded-md border px-2 font-mono text-xs font-bold transition-all cursor-pointer ${
                  active
                    ? 'border-cyan-400 bg-cyan-500/20 text-cyan-200'
                    : clearedNow
                    ? 'border-emerald-500/40 bg-emerald-500/12 text-emerald-300'
                    : 'border-rose-500/40 bg-rose-500/12 text-rose-300'
                }`}
              >
                {q.packetNumber ? `#${q.packetNumber}` : idx + 1}
              </button>
            )
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => navigateTo(safeIdx - 1)}
            disabled={safeIdx === 0}
            className="inline-flex items-center gap-1 rounded-lg border border-[#1F2937] bg-[#111827] px-3 py-1.5 text-xs font-semibold text-slate-200 hover:border-cyan-400/50 disabled:opacity-40 cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" /> Prev
          </button>
          <button
            onClick={() => navigateTo(Math.min(queueQuestions.length - 1, safeIdx + 1))}
            disabled={safeIdx >= queueQuestions.length - 1 && !recentlyClearedId}
            className="inline-flex items-center gap-1 rounded-lg border border-[#1F2937] bg-[#111827] px-3 py-1.5 text-xs font-semibold text-slate-200 hover:border-cyan-400/50 disabled:opacity-40 cursor-pointer"
          >
            Next <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <QuestionCard
        question={currentQ}
        questionNumber={safeIdx + 1}
        totalQuestions={queueQuestions.length}
        mode="error-bank"
        onSubmitted={(selected, isCorrect) => {
          if (isCorrect) {
            setRecentlyClearedId(currentQ.id)
          }
          onRetryMCQ(currentQ.id, selected, isCorrect)
        }}
        onNextAfterErrorBank={() => {
          setRecentlyClearedId(null)
          setCurrentIdx((i) => Math.max(0, Math.min(i, errorBankIds.length - 1)))
        }}
      />
    </div>
  )
}
