// src/components/layout/SessionsSidebar.jsx
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useQueryClient } from '@tanstack/react-query'
import { RefreshCw } from 'lucide-react'
import { useSessions } from '../../hooks/useSessions.js'

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
  })
}

function Skeleton() {
  return (
    <div className="px-4 py-2 space-y-3">
      {[1, 2, 3].map((i) => (
        <div key={i} className="space-y-1.5 animate-pulse">
          <div className="h-3.5 rounded-full bg-[#f0eefb] w-4/5" />
          <div className="h-3 rounded-full bg-[#f8f7ff] w-1/2" />
        </div>
      ))}
    </div>
  )
}

export default function SessionsSidebar() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const activeSessionId = searchParams.get('sessionId')
  const queryClient = useQueryClient()

  const { data: sessions = [], isLoading, isError } = useSessions()

  if (isLoading) return <Skeleton />

  if (isError) {
    return (
      <div className="px-5 py-4 space-y-2">
        <p className="text-[12px] text-red-500">Could not load sessions.</p>
        <button
          onClick={() => queryClient.invalidateQueries({ queryKey: ['sessions'] })}
          className="flex items-center gap-1.5 text-[12px] text-[#5b47e0] hover:underline"
        >
          <RefreshCw size={12} /> Retry
        </button>
      </div>
    )
  }

  const sorted = [...sessions].sort((a, b) => new Date(b.startTime || b.date) - new Date(a.startTime || a.date))

  return (
    <div className="pb-2">
      {sorted.map((session) => {
        const isActive = activeSessionId === String(session.id)
        const dateStr = session.startTime || session.date
        const heading = session.heading || session.title || session.sessionName || `Session ${session.id}`
        const count = session.itemCount ?? session.contentCount ?? 0

        return (
          <button
            key={session.id}
            onClick={() => navigate(`/sessions?sessionId=${session.id}`)}
            className={`w-full text-left px-4 py-2.5 transition-colors ` +
              (isActive ? 'bg-[#ede9fb]' : 'hover:bg-[#f4f2fb]')}
          >
            <p className={`text-[13px] font-medium truncate leading-snug ` +
              (isActive ? 'text-[#5b47e0]' : 'text-[#1a1523]')}>
              {heading}
            </p>
            <div className="flex items-center gap-2 mt-0.5">
              {dateStr && (
                <span className="text-[11px] text-[#9b93c4]">{formatDate(dateStr)}</span>
              )}
              {count > 0 && (
                <>
                  <span className="text-[11px] text-[#b8b3d8]">·</span>
                  <span className="text-[11px] text-[#9b93c4]">{count} items</span>
                </>
              )}
            </div>
          </button>
        )
      })}
    </div>
  )
}
