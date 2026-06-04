// src/pages/TopicsPage.jsx
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import ContentCard from '../components/content/ContentCard.jsx'
import ContentDetailModal from '../components/content/ContentDetailModal.jsx'
import { ChevronLeft, ChevronRight, Layers } from 'lucide-react'

const PAGE_SIZE = 20

async function fetchContent(topicId, page) {
  const { data } = await axios.get('/api/content', {
    params: { topicId, page, limit: PAGE_SIZE },
  })
  return data
}

async function fetchTopic(topicId) {
  const { data } = await axios.get(`/api/topics/${topicId}`)
  return data
}

export default function TopicsPage() {
  const [searchParams] = useSearchParams()
  const topicId = searchParams.get('topicId')
  const [page, setPage] = useState(1)
  const [selectedItem, setSelectedItem] = useState(null)

  const { data: topic } = useQuery({
    queryKey: ['topic', topicId],
    queryFn: () => fetchTopic(topicId),
    enabled: !!topicId,
  })

  const { data, isLoading } = useQuery({
    queryKey: ['content', topicId, page],
    queryFn: () => fetchContent(topicId, page),
    enabled: !!topicId,
    keepPreviousData: true,
  })

  const items = data?.items || []
  const total = data?.total || 0
  const totalPages = Math.ceil(total / PAGE_SIZE)

  if (!topicId) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center px-8 py-24">
        <div className="w-16 h-16 rounded-2xl bg-[#ede9fb] flex items-center justify-center mb-5">
          <Layers size={28} className="text-[#5b47e0]" />
        </div>
        <h2 className="text-[18px] font-semibold text-[#1a1523] mb-2">Select a topic</h2>
        <p className="text-[14px] text-[#9b93c4] max-w-xs">
          Choose a topic from the sidebar to browse your saved knowledge.
        </p>
      </div>
    )
  }

  return (
    <div className="p-8 max-w-[1200px]">
      {/* Page header */}
      <div className="mb-7">
        <h1 className="text-[22px] font-bold text-[#1a1523] mb-0.5">
          {topic?.name || '—'}
        </h1>
        <p className="text-[14px] text-[#9b93c4]">{total} items saved</p>
      </div>

      {/* Loading */}
      {isLoading && (
        <div className="grid grid-cols-2 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="bg-white border border-[#e8e5f5] rounded-xl p-4 animate-pulse">
              <div className="h-5 w-16 bg-[#f0eefb] rounded-full mb-3" />
              <div className="h-4 w-3/4 bg-[#f0eefb] rounded mb-2" />
              <div className="h-3 w-full bg-[#f8f7ff] rounded mb-1" />
              <div className="h-3 w-2/3 bg-[#f8f7ff] rounded" />
            </div>
          ))}
        </div>
      )}

      {/* Grid */}
      {!isLoading && items.length > 0 && (
        <>
          <div className="grid grid-cols-2 gap-4 xl:grid-cols-2 md:grid-cols-1">
            {items.map((item) => (
              <ContentCard key={item.id} item={item} onClick={setSelectedItem} />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-[#e8e5f5]">
              <span className="text-[13px] text-[#9b93c4]">
                Page {page} of {totalPages}
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-[13px] font-medium rounded-lg border border-[#e8e5f5] text-[#6b5fa0] hover:bg-[#f4f2fb] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronLeft size={15} /> Previous
                </button>
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-[13px] font-medium rounded-lg border border-[#e8e5f5] text-[#6b5fa0] hover:bg-[#f4f2fb] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  Next <ChevronRight size={15} />
                </button>
              </div>
            </div>
          )}
        </>
      )}

      {/* Empty */}
      {!isLoading && items.length === 0 && (
        <div className="text-center py-20 text-[#9b93c4] text-[14px]">
          No items saved to this topic yet.
        </div>
      )}

      {/* Modal */}
      {selectedItem && (
        <ContentDetailModal item={selectedItem} onClose={() => setSelectedItem(null)} />
      )}
    </div>
  )
}
