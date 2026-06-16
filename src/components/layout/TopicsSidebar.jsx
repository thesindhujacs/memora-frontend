// src/components/layout/TopicsSidebar.jsx
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useQueryClient } from '@tanstack/react-query'
import { ChevronDown, RefreshCw } from 'lucide-react'
import { useState } from 'react'
import { useTopicTree } from '../../hooks/useTopicTree.js'

function Skeleton() {
  return (
    <div className="px-5 py-2 space-y-2">
      {[80, 65, 72].map((w, i) => (
        <div
          key={i}
          className="h-4 rounded-full bg-[#f0eefb] animate-pulse"
          style={{ width: `${w}%` }}
        />
      ))}
    </div>
  )
}

export default function TopicsSidebar() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const activeTopicId = searchParams.get('topicId')
  const [collapsed, setCollapsed] = useState({})
  const queryClient = useQueryClient()

  const { data: tree = [], isLoading, isError } = useTopicTree()

  const toggleCollapse = (id) =>
    setCollapsed((prev) => ({ ...prev, [id]: !prev[id] }))

  if (isLoading) return <Skeleton />

  if (isError) {
    return (
      <div className="px-5 py-4 space-y-2">
        <p className="text-[12px] text-red-500">Could not load topics.</p>
        <button
          onClick={() => queryClient.invalidateQueries({ queryKey: ['topics-tree'] })}
          className="flex items-center gap-1.5 text-[12px] text-[#5b47e0] hover:underline"
        >
          <RefreshCw size={12} /> Retry
        </button>
      </div>
    )
  }

  // The backend returns either a flat topic list or a tree with subjects.
  // Support both: if items have a `children` or `topics` field treat as tree,
  // otherwise group by subjectName.
  const isTree = tree.length > 0 && (tree[0]?.children || tree[0]?.topics)

  if (isTree) {
    return (
      <div className="pb-2">
        {tree.map((subject) => {
          const subjectTopics = subject.children || subject.topics || []
          const isOpen = !collapsed[subject.id]
          return (
            <div key={subject.id}>
              <button
                onClick={() => toggleCollapse(subject.id)}
                className="w-full flex items-center justify-between px-5 py-2 text-left group"
              >
                <span className="text-[13px] font-semibold text-[#1a1523] truncate">
                  {subject.name || subject.subjectName}
                </span>
                <ChevronDown
                  size={14}
                  className={`text-[#9b93c4] transition-transform flex-shrink-0 ${isOpen ? '' : '-rotate-90'}`}
                />
              </button>
              {isOpen && (
                <div className="mb-1">
                  {subjectTopics.map((topic) => {
                    const isActive = activeTopicId === String(topic.id)
                    return (
                      <button
                        key={topic.id}
                        onClick={() => navigate(`/topics?topicId=${topic.id}`)}
                        className={`w-full flex items-center justify-between px-5 py-1.5 text-left transition-colors rounded-none ` +
                          (isActive
                            ? 'bg-[#ede9fb] text-[#5b47e0]'
                            : 'text-[#4b4270] hover:bg-[#f4f2fb]')}
                      >
                        <span className="text-[13px] truncate pr-2">
                          {topic.name || topic.topicName}
                        </span>
                        <span className={`text-[11px] font-semibold px-1.5 py-0.5 rounded-full flex-shrink-0 ` +
                          (isActive ? 'bg-[#d6cffa] text-[#5b47e0]' : 'bg-[#f0eefb] text-[#9b93c4]')}>
                          {topic.itemCount ?? topic.contentCount ?? 0}
                        </span>
                      </button>
                    )
                  })}
                </div>
              )}
            </div>
          )
        })}
      </div>
    )
  }

  // Flat topic list — group by subjectName
  const subjects = [...new Map(tree.map((t) => [t.subjectId || t.subjectName, { id: t.subjectId || t.subjectName, name: t.subjectName || 'Topics' }])).values()]

  return (
    <div className="pb-2">
      {subjects.map((subject) => {
        const subjectTopics = tree.filter((t) => (t.subjectId || t.subjectName) === subject.id)
        const isOpen = !collapsed[subject.id]
        return (
          <div key={subject.id}>
            <button
              onClick={() => toggleCollapse(subject.id)}
              className="w-full flex items-center justify-between px-5 py-2 text-left"
            >
              <span className="text-[13px] font-semibold text-[#1a1523] truncate">{subject.name}</span>
              <ChevronDown
                size={14}
                className={`text-[#9b93c4] transition-transform flex-shrink-0 ${isOpen ? '' : '-rotate-90'}`}
              />
            </button>
            {isOpen && (
              <div className="mb-1">
                {subjectTopics.map((topic) => {
                  const isActive = activeTopicId === String(topic.id)
                  return (
                    <button
                      key={topic.id}
                      onClick={() => navigate(`/topics?topicId=${topic.id}`)}
                      className={`w-full flex items-center justify-between px-5 py-1.5 text-left transition-colors ` +
                        (isActive ? 'bg-[#ede9fb] text-[#5b47e0]' : 'text-[#4b4270] hover:bg-[#f4f2fb]')}
                    >
                      <span className="text-[13px] truncate pr-2">{topic.name || topic.topicName}</span>
                      <span className={`text-[11px] font-semibold px-1.5 py-0.5 rounded-full flex-shrink-0 ` +
                        (isActive ? 'bg-[#d6cffa] text-[#5b47e0]' : 'bg-[#f0eefb] text-[#9b93c4]')}>
                        {topic.itemCount ?? topic.contentCount ?? 0}
                      </span>
                    </button>
                  )
                })}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
