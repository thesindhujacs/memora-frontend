// src/components/content/ContentDetailModal.jsx
import { useEffect, useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { X, Trash2, ExternalLink, AlertCircle } from 'lucide-react'
import { deleteContent } from '../../api/content.js'
import { useToast } from '../ui/Toast.jsx'

const TYPE_STYLES = {
  TEXT: { label: 'Text', bg: 'bg-blue-50', text: 'text-blue-700' },
  IMAGE: { label: 'Image', bg: 'bg-green-50', text: 'text-green-700' },
  NOTE: { label: 'Note', bg: 'bg-amber-50', text: 'text-amber-700' },
  PDF: { label: 'PDF', bg: 'bg-red-50', text: 'text-red-700' },
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export default function ContentDetailModal({ item, onClose, topicId }) {
  const [confirming, setConfirming] = useState(false)
  const queryClient = useQueryClient()
  const { showToast } = useToast()

  const style = item ? (TYPE_STYLES[item.type] || TYPE_STYLES.TEXT) : TYPE_STYLES.TEXT

  const deleteMutation = useMutation({
    mutationFn: () => deleteContent(item.id),
    onSuccess: () => {
      // Invalidate topic-content queries so the list refreshes
      queryClient.invalidateQueries({ queryKey: ['topic-content'] })
      queryClient.invalidateQueries({ queryKey: ['session-content'] })
      queryClient.invalidateQueries({ queryKey: ['topics-tree'] })
      showToast('Item deleted', 'success')
      onClose()
    },
    onError: () => {
      showToast('Failed to delete item', 'error')
    },
  })

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  if (!item) return null

  const url = item.url || item.sourceUrl
  const title = item.title || item.pageTitle || 'Untitled'
  const fullContent = item.fullContent || item.content || item.text || ''
  const dateSaved = item.dateSaved || item.createdAt || item.savedAt

  let hostname = null
  try { hostname = url ? new URL(url).hostname : null } catch {}

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-6"
      style={{ background: 'rgba(26,21,35,0.45)', backdropFilter: 'blur(2px)' }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col"
        style={{ width: '60%', maxWidth: '800px', maxHeight: '85vh', minWidth: '480px' }}
      >
        {/* Header */}
        <div className="flex items-start justify-between p-6 border-b border-[#e8e5f5]">
          <div className="flex-1 pr-4">
            <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${style.bg} ${style.text} mb-2`}>
              {style.label}
            </span>
            <h2 className="text-[17px] font-semibold text-[#1a1523] leading-snug">{title}</h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[#9b93c4] hover:bg-[#f4f2fb] hover:text-[#5b47e0] transition-colors flex-shrink-0"
          >
            <X size={18} />
          </button>
        </div>

        {/* Meta */}
        <div className="flex items-center gap-4 px-6 py-3 bg-[#f8f7ff] border-b border-[#e8e5f5]">
          {hostname && (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[12px] text-[#5b47e0] hover:underline"
            >
              <ExternalLink size={13} />
              {hostname}
            </a>
          )}
          {dateSaved && (
            <span className="text-[12px] text-[#9b93c4]">{formatDate(dateSaved)}</span>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <p className="text-[14px] text-[#3d3360] leading-relaxed whitespace-pre-wrap">
            {fullContent}
          </p>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end px-6 py-4 border-t border-[#e8e5f5] gap-3">
          {confirming ? (
            <>
              <div className="flex items-center gap-2 text-[13px] text-[#9b3333] mr-auto">
                <AlertCircle size={15} />
                Are you sure you want to delete this? This cannot be undone.
              </div>
              <button
                onClick={() => setConfirming(false)}
                className="px-4 py-2 text-[13px] font-medium text-[#6b5fa0] rounded-lg hover:bg-[#f4f2fb] transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => deleteMutation.mutate()}
                disabled={deleteMutation.isPending}
                className="flex items-center gap-2 px-4 py-2 text-[13px] font-medium bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:opacity-60"
              >
                <Trash2 size={14} />
                {deleteMutation.isPending ? 'Deleting…' : 'Confirm Delete'}
              </button>
            </>
          ) : (
            <button
              onClick={() => setConfirming(true)}
              className="flex items-center gap-2 px-4 py-2 text-[13px] font-medium text-[#9b3333] rounded-lg hover:bg-red-50 transition-colors border border-transparent hover:border-red-200"
            >
              <Trash2 size={14} />
              Delete
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
