// src/pages/ExamPage.jsx
import { useState } from 'react'
import { useQuery, useMutation } from '@tanstack/react-query'
import { GraduationCap, RefreshCw, CheckCircle, AlertTriangle, XCircle, Loader2, BookOpen } from 'lucide-react'
import { createExam, getExamCoverage, setActiveExam } from '../api/exams.js'
import { useToast } from '../components/ui/Toast.jsx'

function CoverageBar({ pct }) {
  const color = pct >= 70 ? 'bg-emerald-500' : pct >= 30 ? 'bg-amber-400' : 'bg-red-500'
  return (
    <div className="flex-1 bg-[#f0eefb] rounded-full h-2 overflow-hidden">
      <div
        className={`h-full rounded-full transition-all duration-700 ${color}`}
        style={{ width: `${Math.min(100, pct)}%` }}
      />
    </div>
  )
}

function StatusBadge({ pct }) {
  if (pct >= 70)
    return (
      <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700">
        <CheckCircle size={11} /> Well Covered
      </span>
    )
  if (pct >= 30)
    return (
      <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-700">
        <AlertTriangle size={11} /> Partial
      </span>
    )
  return (
    <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-red-50 text-red-700">
      <XCircle size={11} /> Gap
    </span>
  )
}

export default function ExamPage() {
  const [examName, setExamName] = useState('')
  const [syllabus, setSyllabus] = useState('')
  const [createdExam, setCreatedExam] = useState(null) // { id, examName }
  const [studyMode, setStudyMode] = useState(false)
  const [error, setError] = useState(null)
  const { showToast } = useToast()

  // Create exam mutation
  const createMutation = useMutation({
    mutationFn: () => createExam(examName, syllabus),
    onSuccess: (data) => {
      setCreatedExam(data)
      setError(null)
    },
    onError: () => {
      setError('Failed to parse syllabus. Please try again.')
    },
  })

  // Poll coverage every 30 seconds once exam exists
  const { data: coverageData } = useQuery({
    queryKey: ['exam-coverage', createdExam?.id],
    queryFn: () => getExamCoverage(createdExam.id),
    enabled: !!createdExam?.id,
    refetchInterval: 30_000,
  })

  const toggleStudyMode = async (on) => {
    if (!createdExam?.id) return
    try {
      await setActiveExam(createdExam.id, on)
      setStudyMode(on)
      showToast(on ? `Study mode activated for ${createdExam.examName || examName}` : 'Study mode deactivated', 'success')
    } catch {
      showToast('Could not update study mode', 'error')
    }
  }

  const handleReset = () => {
    setCreatedExam(null)
    setCoverageData(null)
    setStudyMode(false)
    setExamName('')
    setSyllabus('')
    setError(null)
  }

  // Filled state — exam created, show coverage
  if (createdExam) {
    const topics = coverageData?.topics || createdExam?.topics || []
    const covered = topics.filter((t) => t.coverage >= 70).length
    const partial = topics.filter((t) => t.coverage >= 30 && t.coverage < 70).length
    const gaps = topics.filter((t) => t.coverage < 30).length
    const avg = topics.length
      ? Math.round(topics.reduce((s, t) => s + (t.coverage ?? t.coveragePercentage ?? 0), 0) / topics.length)
      : 0
    const displayName = createdExam.examName || examName

    return (
      <div className="p-8 max-w-[860px]">
        {/* Study mode banner */}
        {studyMode && (
          <div className="mb-5 px-4 py-3 bg-emerald-50 border border-emerald-200 rounded-xl text-[13px] font-medium text-emerald-800 flex items-center gap-2">
            <BookOpen size={15} className="flex-shrink-0" />
            Active exam: <strong>{displayName}</strong> is set. Content saved now counts toward coverage.
          </div>
        )}

        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="text-[22px] font-bold text-[#1a1523] mb-1">{displayName}</h1>
            <p className="text-[14px] text-[#9b93c4]">Syllabus coverage analysis</p>
          </div>
          <div className="flex items-center gap-2">
            {/* Study mode toggle */}
            <button
              onClick={() => toggleStudyMode(!studyMode)}
              className={`flex items-center gap-2 px-4 py-2 text-[13px] font-medium rounded-lg border transition-colors ${
                studyMode
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-700 hover:bg-emerald-100'
                  : 'border-[#e8e5f5] text-[#6b5fa0] hover:bg-[#f4f2fb]'
              }`}
            >
              <BookOpen size={14} />
              {studyMode ? 'Study Mode On' : 'Study Mode'}
            </button>
            <button
              onClick={handleReset}
              className="flex items-center gap-2 px-4 py-2 text-[13px] font-medium text-[#6b5fa0] border border-[#e8e5f5] rounded-lg hover:bg-[#f4f2fb] transition-colors"
            >
              <RefreshCw size={14} /> New Exam
            </button>
          </div>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Overall Coverage', value: `${avg}%`, color: avg >= 70 ? 'text-emerald-600' : avg >= 30 ? 'text-amber-600' : 'text-red-600' },
            { label: 'Well Covered', value: covered, color: 'text-emerald-600' },
            { label: 'Partial', value: partial, color: 'text-amber-600' },
            { label: 'Gaps', value: gaps, color: 'text-red-600' },
          ].map(({ label, value, color }) => (
            <div key={label} className="bg-white border border-[#e8e5f5] rounded-xl p-4 text-center">
              <p className={`text-[22px] font-bold ${color}`}>{value}</p>
              <p className="text-[12px] text-[#9b93c4] mt-0.5">{label}</p>
            </div>
          ))}
        </div>

        {/* Topic rows */}
        {topics.length > 0 ? (
          <div className="bg-white border border-[#e8e5f5] rounded-2xl overflow-hidden">
            {topics.map((topic, i) => {
              const pct = topic.coverage ?? topic.coveragePercentage ?? 0
              const count = topic.itemCount ?? topic.contentCount ?? 0
              const name = topic.name || topic.topicName
              return (
                <div
                  key={name}
                  className={`flex items-center gap-4 px-5 py-4 ${i !== topics.length - 1 ? 'border-b border-[#f0eefb]' : ''}`}
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-[14px] font-medium text-[#1a1523] truncate">{name}</p>
                    <p className="text-[12px] text-[#9b93c4] mt-0.5">{count} items mapped</p>
                  </div>
                  <div className="flex items-center gap-3 flex-shrink-0" style={{ width: '40%' }}>
                    <CoverageBar pct={pct} />
                    <span className="text-[13px] font-semibold text-[#1a1523] w-9 text-right">{pct}%</span>
                  </div>
                  <div className="flex-shrink-0 w-32 flex justify-end">
                    <StatusBadge pct={pct} />
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="text-center py-12 text-[#9b93c4] text-[14px] animate-pulse">
            Analysing coverage…
          </div>
        )}
      </div>
    )
  }

  // Empty state form
  return (
    <div className="flex items-center justify-center min-h-full py-16 px-8">
      <div className="w-full max-w-[560px]">
        <div className="flex justify-center mb-6">
          <div className="w-14 h-14 rounded-2xl bg-[#ede9fb] flex items-center justify-center">
            <GraduationCap size={26} className="text-[#5b47e0]" />
          </div>
        </div>

        <h2 className="text-[20px] font-bold text-[#1a1523] text-center mb-1.5">Exam Coverage Check</h2>
        <p className="text-[14px] text-[#9b93c4] text-center mb-8 leading-relaxed">
          Paste your exam syllabus and Memora will show you how well your saved notes cover each topic.
        </p>

        <div className="bg-white border border-[#e8e5f5] rounded-2xl p-6 space-y-4">
          <div>
            <label className="block text-[13px] font-semibold text-[#1a1523] mb-1.5">Exam name</label>
            <input
              type="text"
              value={examName}
              onChange={(e) => setExamName(e.target.value)}
              placeholder="e.g. CS3420 Final Exam"
              className="w-full px-3.5 py-2.5 text-[14px] bg-[#f8f7ff] border border-[#e8e5f5] rounded-xl text-[#1a1523] placeholder-[#b8b3d8] focus:outline-none focus:border-[#5b47e0] focus:ring-2 focus:ring-[#ede9fb] transition-all"
            />
          </div>

          <div>
            <label className="block text-[13px] font-semibold text-[#1a1523] mb-1.5">Syllabus</label>
            <textarea
              value={syllabus}
              onChange={(e) => setSyllabus(e.target.value)}
              placeholder="Paste your syllabus topics here, one per line or as a block of text…"
              rows={8}
              className="w-full px-3.5 py-2.5 text-[14px] bg-[#f8f7ff] border border-[#e8e5f5] rounded-xl text-[#1a1523] placeholder-[#b8b3d8] focus:outline-none focus:border-[#5b47e0] focus:ring-2 focus:ring-[#ede9fb] transition-all resize-none leading-relaxed"
            />
          </div>

          {error && <p className="text-[13px] text-red-600 flex items-center gap-2"><XCircle size={14} /> {error}</p>}

          <button
            onClick={() => createMutation.mutate()}
            disabled={!examName.trim() || !syllabus.trim() || createMutation.isPending}
            className="w-full py-3 text-[14px] font-semibold bg-[#5b47e0] text-white rounded-xl hover:bg-[#4a39cc] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {createMutation.isPending ? (
              <span className="flex items-center justify-center gap-2">
                <Loader2 size={15} className="animate-spin" /> Analysing…
              </span>
            ) : (
              'Parse Syllabus'
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
