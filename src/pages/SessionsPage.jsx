// src/pages/SessionsPage.jsx
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import ContentCard from '../components/content/ContentCard.jsx'
import ContentDetailModal from '../components/content/ContentDetailModal.jsx'
import { Clock } from 'lucide-react'
import { topics as allTopicsData } from '../mocks/data.js'

async function fetchSession(sessionId) {
  const { data } = await axios.get(`/api/sessions/${sessionId}`)
  return data
}

async function fetchSessionContent(sessionId) {
  const { data } = await axios.get('/api/content', {
    params: { sessionId, limit: 100 },
  })
  return data
}

function formatDateRange(iso) {
  return new Date(iso).toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export default function SessionsPage() {
  const [searchParams] = useSearchParams()
  const sessionId = searchParams.get('sessionId')
  const [selectedItem, setSelectedItem] = useState(null)

  const { data: session } = useQuery({
    queryKey: ['session', sessionId],
    queryFn: () => fetchSession(sessionId),
    enabled: !!sessionId,
  })

  const { data, isLoading } = useQuery({
    queryKey: ['content', 'session', sessionId],
    queryFn: () => fetchSessionContent(sessionId),
    enabled: !!sessionId,
  })

  const items = data?.items || []

  // Group items by topicId
  const grouped = items.reduce((acc, item) => {
    if (!acc[item.topicId]) acc[item.topicId] = []
    acc[item.topicId].push(item)
    return acc
  }, {})

  const getTopicName = (topicId) => {
    const t = allTopicsData.find((t) => t.id === topicId)
    return t?.name || topicId
  }

  if (!sessionId) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center px-8 py-24">
        <div className="w-16 h-16 rounded-2xl bg-[#ede9fb] flex items-center justify-center mb-5">
          <Clock size={28} className="text-[#5b47e0]" />
        </div>
        <h2 className="text-[18px] font-semibold text-[#1a1523] mb-2">Select a session</h2>
        <p className="text-[14px] text-[#9b93c4] max-w-xs">
          Choose a study session from the sidebar to review what you saved.
        </p>
      </div>
    )
  }

  return (
    <div className="p-8 max-w-[1200px]">
      {/* Session header */}
      {session && (
        <div className="mb-8">
          <h1 className="text-[22px] font-bold text-[#1a1523] leading-snug mb-1.5">
            {session.heading}
          </h1>
          <p className="text-[14px] text-[#9b93c4]">{formatDateRange(session.date)}</p>
        </div>
      )}

      {/* Loading skeleton */}
      {isLoading && (
        <div className="space-y-8">
          {[1, 2].map((i) => (
            <div key={i}>
              <div className="h-4 w-40 bg-[#f0eefb] rounded mb-4 animate-pulse" />
              <div className="grid grid-cols-2 gap-4">
                {[1, 2].map((j) => (
                  <div key={j} className="bg-white border border-[#e8e5f5] rounded-xl p-4 animate-pulse">
                    <div className="h-5 w-16 bg-[#f0eefb] rounded-full mb-3" />
                    <div className="h-4 w-3/4 bg-[#f0eefb] rounded mb-2" />
                    <div className="h-3 w-full bg-[#f8f7ff] rounded" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Grouped content */}
      {!isLoading && Object.entries(grouped).length > 0 && (
        <div className="space-y-10">
          {Object.entries(grouped).map(([topicId, topicItems]) => (
            <div key={topicId}>
              <div className="flex items-center gap-3 mb-4">
                <h2 className="text-[15px] font-semibold text-[#1a1523]">
                  {getTopicName(topicId)}
                </h2>
                <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#f0eefb] text-[#9b93c4]">
                  {topicItems.length}
                </span>
                <div className="flex-1 h-px bg-[#e8e5f5]" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                {topicItems.map((item) => (
                  <ContentCard key={item.id} item={item} onClick={setSelectedItem} />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {!isLoading && items.length === 0 && (
        <div className="text-center py-20 text-[#9b93c4] text-[14px]">
          No items in this session.
        </div>
      )}

      {selectedItem && (
        <ContentDetailModal item={selectedItem} onClose={() => setSelectedItem(null)} />
      )}
    </div>
  )
}
