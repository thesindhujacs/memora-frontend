// src/components/content/SaveContentModal.jsx
import { useState, useRef } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { X, Type, StickyNote, Image, FileText, Upload, Loader2 } from 'lucide-react'
import { saveContent } from '../../api/content.js'
import { useToast } from '../ui/Toast.jsx'

const TYPES = [
  { id: 'TEXT', label: 'Text', icon: Type },
  { id: 'NOTE', label: 'Note', icon: StickyNote },
  { id: 'IMAGE', label: 'Image', icon: Image },
  { id: 'PDF', label: 'PDF', icon: FileText },
]

export default function SaveContentModal({ onClose }) {
  const [type, setType] = useState('TEXT')
  const [content, setContent] = useState('')
  const [sourceUrl, setSourceUrl] = useState('')
  const [pageTitle, setPageTitle] = useState('')
  const [file, setFile] = useState(null)
  const [error, setError] = useState(null)
  const fileRef = useRef(null)
  const queryClient = useQueryClient()
  const { showToast } = useToast()

  const mutation = useMutation({
    mutationFn: (payload) => saveContent(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['topics-tree'] })
      queryClient.invalidateQueries({ queryKey: ['topic-content'] })
      showToast('Saved to Memora', 'success')
      onClose()
    },
    onError: (err) => {
      setError(err.response?.data?.message || 'Failed to save. Please try again.')
    },
  })

  const handleSave = () => {
    setError(null)
    if (type === 'IMAGE' || type === 'PDF') {
      if (!file) { setError('Please select a file.'); return }
      const formData = new FormData()
      formData.append('file', file)
      formData.append('type', type)
      if (sourceUrl) formData.append('sourceUrl', sourceUrl)
      if (pageTitle) formData.append('pageTitle', pageTitle)
      mutation.mutate(formData)
    } else {
      if (!content.trim()) { setError('Please enter some content.'); return }
      mutation.mutate({ type, content, sourceUrl, pageTitle })
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-6"
      style={{ background: 'rgba(26,21,35,0.45)', backdropFilter: 'blur(2px)' }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-[520px] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#e8e5f5]">
          <h2 className="text-[16px] font-semibold text-[#1a1523]">Save to Memora</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[#9b93c4] hover:bg-[#f4f2fb] hover:text-[#5b47e0] transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Type selector */}
          <div>
            <label className="block text-[12px] font-semibold text-[#6b5fa0] uppercase tracking-wide mb-2">
              Type
            </label>
            <div className="grid grid-cols-4 gap-2">
              {TYPES.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => { setType(id); setError(null) }}
                  className={`flex flex-col items-center gap-1.5 py-3 rounded-xl border text-[12px] font-semibold transition-all ${
                    type === id
                      ? 'bg-[#ede9fb] border-[#5b47e0] text-[#5b47e0]'
                      : 'border-[#e8e5f5] text-[#9b93c4] hover:bg-[#f4f2fb]'
                  }`}
                >
                  <Icon size={16} />
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Content / File input */}
          {type === 'IMAGE' || type === 'PDF' ? (
            <div>
              <label className="block text-[13px] font-semibold text-[#1a1523] mb-1.5">
                File
              </label>
              <div
                onClick={() => fileRef.current?.click()}
                className="flex flex-col items-center justify-center gap-2 py-8 border-2 border-dashed border-[#e8e5f5] rounded-xl cursor-pointer hover:border-[#5b47e0] hover:bg-[#f8f7ff] transition-all"
              >
                <Upload size={22} className="text-[#9b93c4]" />
                {file ? (
                  <span className="text-[13px] font-medium text-[#5b47e0]">{file.name}</span>
                ) : (
                  <span className="text-[13px] text-[#9b93c4]">
                    Click to upload {type === 'PDF' ? 'PDF' : 'image'}
                  </span>
                )}
              </div>
              <input
                ref={fileRef}
                type="file"
                accept={type === 'PDF' ? '.pdf' : 'image/*'}
                className="hidden"
                onChange={(e) => setFile(e.target.files[0] || null)}
              />
            </div>
          ) : (
            <div>
              <label className="block text-[13px] font-semibold text-[#1a1523] mb-1.5">
                Content
              </label>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder={type === 'NOTE' ? 'Write your note…' : 'Paste or type text content…'}
                rows={5}
                className="w-full px-3.5 py-2.5 text-[14px] bg-[#f8f7ff] border border-[#e8e5f5] rounded-xl text-[#1a1523] placeholder-[#b8b3d8] focus:outline-none focus:border-[#5b47e0] focus:ring-2 focus:ring-[#ede9fb] transition-all resize-none"
              />
            </div>
          )}

          {/* URL + Title */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[13px] font-semibold text-[#1a1523] mb-1.5">
                Source URL <span className="font-normal text-[#9b93c4]">(optional)</span>
              </label>
              <input
                type="url"
                value={sourceUrl}
                onChange={(e) => setSourceUrl(e.target.value)}
                placeholder="https://…"
                className="w-full px-3.5 py-2 text-[13px] bg-[#f8f7ff] border border-[#e8e5f5] rounded-xl text-[#1a1523] placeholder-[#b8b3d8] focus:outline-none focus:border-[#5b47e0] focus:ring-2 focus:ring-[#ede9fb] transition-all"
              />
            </div>
            <div>
              <label className="block text-[13px] font-semibold text-[#1a1523] mb-1.5">
                Page title <span className="font-normal text-[#9b93c4]">(optional)</span>
              </label>
              <input
                type="text"
                value={pageTitle}
                onChange={(e) => setPageTitle(e.target.value)}
                placeholder="Title of the page"
                className="w-full px-3.5 py-2 text-[13px] bg-[#f8f7ff] border border-[#e8e5f5] rounded-xl text-[#1a1523] placeholder-[#b8b3d8] focus:outline-none focus:border-[#5b47e0] focus:ring-2 focus:ring-[#ede9fb] transition-all"
              />
            </div>
          </div>

          {error && (
            <p className="text-[13px] text-red-600">{error}</p>
          )}

          <button
            onClick={handleSave}
            disabled={mutation.isPending}
            className="w-full py-3 text-[14px] font-semibold bg-[#5b47e0] text-white rounded-xl hover:bg-[#4a39cc] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {mutation.isPending ? (
              <><Loader2 size={15} className="animate-spin" /> Saving…</>
            ) : (
              'Save'
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
