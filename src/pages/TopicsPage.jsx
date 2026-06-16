// src/pages/TopicsPage.jsx
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useQueryClient } from '@tanstack/react-query'
import ContentCard from '../components/content/ContentCard.jsx'
import ContentDetailModal from '../components/content/ContentDetailModal.jsx'
import { ChevronLeft, ChevronRight, Layers } from 'lucide-react'
import { useTopicContent } from '../hooks/useTopicContent.js'

const PAGE_SIZE = 20

function LoadingSkeleton() {
  return (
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
  )
}

export default function TopicsPage() {
  const [searchParams] = useSearchParams()
  const topicId = searchParams.get('topicId')
  const [page, setPage] = useState(0)
  const [selectedItem, setSelectedItem] = useState(null)

  const { data, isLoading, isError } = useTopicContent(topicId, page, PAGE_SIZE)

  // Support both paginated { content, totalElements } and flat array responses
  const items = data?.content || data?.items || (Array.isArray(data) ? data : [])
  const total = data?.totalElements ?? data?.total ?? items.length
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))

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
        <p className="text-[14px] text-[#9b93c4]">{total} items saved</p>
      </div>

      {/* Loading */}
      {isLoading && <LoadingSkeleton />}

      {/* Error */}
      {isError && !isLoading && (
        <div className="text-center py-20">
          <p className="text-[14px] text-red-500 mb-2">Failed to load content.</p>
          <p className="text-[13px] text-[#9b93c4]">Please try again later.</p>
        </div>
      )}

      {/* Grid */}
      {!isLoading && !isError && items.length > 0 && (
        <>
          <div className="grid grid-cols-2 gap-4">
            {items.map((item) => (
              <ContentCard key={item.id} item={item} onClick={setSelectedItem} />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-[#e8e5f5]">
              <span className="text-[13px] text-[#9b93c4]">
                Page {page + 1} of {totalPages}
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => setPage((p) => Math.max(0, p - 1))}
                  disabled={page === 0}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-[13px] font-medium rounded-lg border border-[#e8e5f5] text-[#6b5fa0] hover:bg-[#f4f2fb] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronLeft size={15} /> Previous
                </button>
                <button
                  onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
                  disabled={page >= totalPages - 1}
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
      {!isLoading && !isError && items.length === 0 && (
        <div className="text-center py-20 text-[#9b93c4] text-[14px]">
          No content saved under this topic yet. Start highlighting or saving pages to see them here.
        </div>
      )}

      {/* Modal */}
      {selectedItem && (
        <ContentDetailModal
          item={selectedItem}
          onClose={() => setSelectedItem(null)}
          topicId={topicId}
        />
      )}
    </div>
  )
}
