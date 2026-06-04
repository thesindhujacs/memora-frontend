// src/components/layout/TopicsSidebar.jsx
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'

async function fetchSubjects() {
  const { data } = await axios.get('/api/subjects')
  return data
}
async function fetchTopics() {
  const { data } = await axios.get('/api/topics')
  return data
}

export default function TopicsSidebar() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const activeTopicId = searchParams.get('topicId')
  const [collapsed, setCollapsed] = useState({})

  const { data: subjects = [] } = useQuery({ queryKey: ['subjects'], queryFn: fetchSubjects })
  const { data: topics = [] } = useQuery({ queryKey: ['topics'], queryFn: fetchTopics })

  const getTopicsForSubject = (subjectId) =>
    topics.filter((t) => t.subjectId === subjectId)

  const toggleCollapse = (id) =>
    setCollapsed((prev) => ({ ...prev, [id]: !prev[id] }))

  return (
    <div className="pb-2">
      {subjects.map((subject) => {
        const subjectTopics = getTopicsForSubject(subject.id)
        const isOpen = !collapsed[subject.id]
        return (
          <div key={subject.id}>
            <button
              onClick={() => toggleCollapse(subject.id)}
              className="w-full flex items-center justify-between px-5 py-2 text-left group"
            >
              <span className="text-[13px] font-semibold text-[#1a1523] truncate">
                {subject.name}
              </span>
              <ChevronDown
                size={14}
                className={`text-[#9b93c4] transition-transform flex-shrink-0 ${isOpen ? '' : '-rotate-90'}`}
              />
            </button>

            {isOpen && (
              <div className="mb-1">
                {subjectTopics.map((topic) => {
                  const isActive = activeTopicId === topic.id
                  return (
                    <button
                      key={topic.id}
                      onClick={() => navigate(`/topics?topicId=${topic.id}`)}
                      className={`w-full flex items-center justify-between px-5 py-1.5 text-left transition-colors rounded-none ` +
                        (isActive
                          ? 'bg-[#ede9fb] text-[#5b47e0]'
                          : 'text-[#4b4270] hover:bg-[#f4f2fb]')
                      }
                    >
                      <span className="text-[13px] truncate pr-2">{topic.name}</span>
                      <span className={`text-[11px] font-semibold px-1.5 py-0.5 rounded-full flex-shrink-0 ` +
                        (isActive ? 'bg-[#d6cffa] text-[#5b47e0]' : 'bg-[#f0eefb] text-[#9b93c4]')
                      }>
                        {topic.itemCount}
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
