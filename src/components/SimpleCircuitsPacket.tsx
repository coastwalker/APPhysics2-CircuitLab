import React, { useState, useMemo } from 'react'
import {
  ClipboardCheck,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  XCircle,
  List,
  Maximize2,
  Filter,
} from 'lucide-react'
import { PACKET_MCQS } from '../data'
import { UserProgress } from '../types'
import { QuestionCard } from './QuestionCard'

type PacketFilter = 'all' | 'current' | 'resistivity' | 'switches' | 'unsolved'

interface SimpleCircuitsPacketProps {
  progress: UserProgress
  onRecordMCQ: (
    questionId: string,
    selected: ('A' | 'B' | 'C' | 'D')[],
    isCorrect: boolean
  ) => void
  onToggleFlag: (questionId: string) => void
}

export const SimpleCircuitsPacket: React.FC<SimpleCircuitsPacketProps> = ({
  progress,
  onRecordMCQ,
  onToggleFlag,
}) => {
  const [filter, setFilter] = useState<PacketFilter>('all')
  const [layoutMode, setLayoutMode] = useState<'focus' | 'worksheet'>('focus')
  const [currentIdx, setCurrentIdx] = useState(0)

  const masteredCount = PACKET_MCQS.filter((q) => progress.attempts[q.id]?.correct).length
  const masteryPct = Math.round((masteredCount / PACKET_MCQS.length) * 100)

  const filteredQuestions = useMemo(() => {
    switch (filter) {
      case 'current':
        return PACKET_MCQS.filter((q) => q.packetTopic === 'current')
      case 'resistivity':
        return PACKET_MCQS.filter((q) => q.packetTopic === 'resistivity')
      case 'switches':
        return PACKET_MCQS.filter((q) => q.packetTopic === 'switches')
      case 'unsolved':
        return PACKET_MCQS.filter((q) => !progress.attempts[q.id]?.correct)
      default:
        return PACKET_MCQS
    }
  }, [filter, progress.attempts])

  const safeIdx = Math.min(currentIdx, Math.max(0, filteredQuestions.length - 1))
  const activeQuestion = filteredQuestions[safeIdx]

  const handleFilterChange = (next: PacketFilter) => {
    setFilter(next)
    setCurrentIdx(0)
  }

  return (
    <div className="space-y-6">
      {/* Dedicated Section Hero Card */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#111827] via-[#0F172A] to-[#0B1120] p-6 shadow-2xl space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/35 bg-amber-500/12 px-3 py-1 text-xs font-mono font-bold text-amber-300">
              <ClipboardCheck className="h-3.5 w-3.5" />
              DEDICATED PACKET • AP COLLEGE BOARD TEST BOOKLET
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-50">
              Simple Circuits Topic Questions
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Every problem from your scanned <strong className="text-slate-100">Simple Circuits Topic Questions</strong>{' '}
              packet (<span className="font-mono text-amber-300">#1–#5, #8–#10, #12–#17, #19–#20, #23–#24, #27</span>),
              complete with custom dark-mode schematics, step-by-step hints, and full AP Trap Breakdowns.
            </p>
          </div>

          {/* Mastery Box */}
          <div className="w-full sm:w-64 rounded-xl border border-[#1F2937] bg-[#090D16]/90 p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono font-bold uppercase text-slate-400">
                Packet Mastery
              </span>
              <span className="font-mono text-xl font-extrabold text-amber-300">
                {masteredCount}/{PACKET_MCQS.length} ({masteryPct}%)
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-400 to-emerald-400 transition-all duration-500"
                style={{ width: `${masteryPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Filters & View Mode Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#1F2937]">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 inline-flex items-center gap-1 text-xs font-semibold text-slate-400">
              <Filter className="h-3.5 w-3.5 text-amber-400" /> Section:
            </span>
            {[
              { id: 'all', label: `All (${PACKET_MCQS.length})` },
              { id: 'current', label: 'Current & Drift (#1–#9)' },
              { id: 'resistivity', label: 'Ohm & Resistivity (#10–#17)' },
              { id: 'switches', label: 'Switches & Loops (#19–#27)' },
              {
                id: 'unsolved',
                label: `Remaining (${PACKET_MCQS.length - masteredCount})`,
              },
            ].map((tab) => {
              const active = filter === tab.id
              return (
                <button
                  key={tab.id}
                  onClick={() => handleFilterChange(tab.id as PacketFilter)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? 'border-amber-400 bg-amber-500/15 text-amber-200'
                      : 'border-[#1F2937] bg-[#0B1120] text-slate-400 hover:text-slate-200 hover:border-slate-600'
                  }`}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>

          <div className="flex items-center gap-1 rounded-lg border border-[#1F2937] bg-[#090D16] p-1">
            <button
              onClick={() => setLayoutMode('focus')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                layoutMode === 'focus'
                  ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-500/40'
                  : 'text-slate-400 hover:text-slate-200 border border-transparent'
              }`}
            >
              <Maximize2 className="h-3.5 w-3.5" />
              Single Card
            </button>
            <button
              onClick={() => setLayoutMode('worksheet')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                layoutMode === 'worksheet'
                  ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-500/40'
                  : 'text-slate-400 hover:text-slate-200 border border-transparent'
              }`}
            >
              <List className="h-3.5 w-3.5" />
              Full Worksheet
            </button>
          </div>
        </div>
      </section>

      {filteredQuestions.length === 0 ? (
        <div className="rounded-2xl border border-emerald-500/30 bg-[#111827] p-8 text-center space-y-3">
          <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-400" />
          <h2 className="text-lg font-extrabold text-slate-50">
            All 19 Packet Questions Mastered!
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Switch the filter back to &ldquo;All (19)&rdquo; anytime to review any problem.
          </p>
          <button
            onClick={() => handleFilterChange('all')}
            className="rounded-xl bg-amber-400 px-4 py-2 text-xs font-bold text-[#090D16] hover:bg-amber-300 cursor-pointer"
          >
            Show All 19 Problems
          </button>
        </div>
      ) : layoutMode === 'focus' && activeQuestion ? (
        <div className="space-y-4">
          {/* Original Booklet Question Number Jumper */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#1F2937] bg-[#0D1322] px-4 py-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {filteredQuestions.map((q, idx) => {
                const attempt = progress.attempts[q.id]
                const isCurrent = idx === safeIdx
                let pillClass = 'border-[#1F2937] bg-[#111827] text-slate-400 hover:text-slate-200'
                if (isCurrent) {
                  pillClass = 'border-amber-400 bg-amber-500/20 text-amber-200 ring-1 ring-amber-400/40'
                } else if (attempt?.correct) {
                  pillClass = 'border-emerald-500/40 bg-emerald-500/12 text-emerald-300'
                } else if (attempt && !attempt.correct) {
                  pillClass = 'border-rose-500/40 bg-rose-500/12 text-rose-300'
                }

                return (
                  <button
                    key={q.id}
                    onClick={() => setCurrentIdx(idx)}
                    className={`inline-flex h-7 min-w-[2.4rem] items-center justify-center gap-0.5 rounded-md border px-1.5 font-mono text-xs font-bold transition-all cursor-pointer ${pillClass}`}
                    title={q.title}
                  >
                    #{q.packetNumber ?? idx + 1}
                    {attempt?.correct && !isCurrent && <CheckCircle2 className="h-2.5 w-2.5" />}
                    {attempt && !attempt.correct && !isCurrent && <XCircle className="h-2.5 w-2.5" />}
                  </button>
                )
              })}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                disabled={safeIdx === 0}
                className="inline-flex items-center gap-1 rounded-lg border border-[#1F2937] bg-[#111827] px-3 py-1.5 text-xs font-semibold text-slate-200 hover:border-amber-400/50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" /> Prev
              </button>
              <button
                onClick={() =>
                  setCurrentIdx((i) => Math.min(filteredQuestions.length - 1, i + 1))
                }
                disabled={safeIdx === filteredQuestions.length - 1}
                className="inline-flex items-center gap-1 rounded-lg border border-[#1F2937] bg-[#111827] px-3 py-1.5 text-xs font-semibold text-slate-200 hover:border-amber-400/50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                Next <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <QuestionCard
            question={activeQuestion}
            questionNumber={safeIdx + 1}
            totalQuestions={filteredQuestions.length}
            mode="drill"
            onSubmitted={(selected, isCorrect) =>
              onRecordMCQ(activeQuestion.id, selected, isCorrect)
            }
            isFlagged={progress.flaggedIds.includes(activeQuestion.id)}
            onToggleFlag={() => onToggleFlag(activeQuestion.id)}
            alreadyMastered={!!progress.attempts[activeQuestion.id]?.correct}
          />
        </div>
      ) : (
        /* Full Worksheet Scroll Mode */
        <div className="space-y-6">
          {filteredQuestions.map((q, idx) => (
            <QuestionCard
              key={q.id}
              question={q}
              questionNumber={idx + 1}
              totalQuestions={filteredQuestions.length}
              mode="drill"
              onSubmitted={(selected, isCorrect) => onRecordMCQ(q.id, selected, isCorrect)}
              isFlagged={progress.flaggedIds.includes(q.id)}
              onToggleFlag={() => onToggleFlag(q.id)}
              alreadyMastered={!!progress.attempts[q.id]?.correct}
            />
          ))}
        </div>
      )}
    </div>
  )
}
