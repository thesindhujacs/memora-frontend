// src/components/layout/TopNav.jsx
import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { BookOpen, Clock, GraduationCap, Plus } from 'lucide-react'
import SaveContentModal from '../content/SaveContentModal.jsx'

const links = [
  { to: '/topics', label: 'Knowledge Base', icon: BookOpen },
  { to: '/sessions', label: 'Sessions', icon: Clock },
  { to: '/exam', label: 'Exam Prep', icon: GraduationCap },
]

export default function TopNav() {
  const [showSave, setShowSave] = useState(false)

  return (
    <>
      <nav
        style={{ height: 'var(--topnav-height)' }}
        className="flex items-center gap-1 px-6 bg-white border-b border-[#e8e5f5] flex-shrink-0"
      >
        <div className="flex items-center gap-1 flex-1">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-2 px-3 py-1.5 text-[14px] font-medium rounded-lg transition-colors ` +
                (isActive
                  ? 'text-[#5b47e0] bg-[#ede9fb]'
                  : 'text-[#6b5fa0] hover:text-[#5b47e0] hover:bg-[#f4f2fb]')
              }
            >
              {({ isActive }) => (
                <>
                  <Icon size={15} strokeWidth={isActive ? 2.2 : 1.8} />
                  <span>{label}</span>
                </>
              )}
            </NavLink>
          ))}
        </div>

        {/* Save button */}
        <button
          onClick={() => setShowSave(true)}
          className="flex items-center gap-2 px-3.5 py-1.5 text-[13px] font-semibold bg-[#5b47e0] text-white rounded-lg hover:bg-[#4a39cc] transition-colors"
        >
          <Plus size={15} strokeWidth={2.5} />
          Save
        </button>
      </nav>

      {showSave && <SaveContentModal onClose={() => setShowSave(false)} />}
    </>
  )
}
