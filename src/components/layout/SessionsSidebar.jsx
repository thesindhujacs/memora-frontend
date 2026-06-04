// src/components/layout/SessionsSidebar.jsx
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import axios from 'axios'

async function fetchSessions() {
  const { data } = await axios.get('/api/sessions')
  return data
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
  })
}

export default function SessionsSidebar() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const activeSessionId = searchParams.get('sessionId')

  const { data: sessions = [] } = useQuery({
    queryKey: ['sessions'],
    queryFn: fetchSessions,
  })

  return (
    <div className="pb-2">
      {sessions.map((session) => {
        const isActive = activeSessionId === session.id
        return (
          <button
            key={session.id}
            onClick={() => navigate(`/sessions?sessionId=${session.id}`)}
            className={`w-full text-left px-4 py-2.5 transition-colors ` +
              (isActive ? 'bg-[#ede9fb]' : 'hover:bg-[#f4f2fb]')
            }
          >
            <p className={`text-[13px] font-medium truncate leading-snug ` +
              (isActive ? 'text-[#5b47e0]' : 'text-[#1a1523]')
            }>
              {session.heading}
            </p>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-[11px] text-[#9b93c4]">
                {formatDate(session.date)}
              </span>
              <span className="text-[11px] text-[#b8b3d8]">·</span>
              <span className="text-[11px] text-[#9b93c4]">
                {session.itemCount} items
              </span>
            </div>
          </button>
        )
      })}
    </div>
  )
}
