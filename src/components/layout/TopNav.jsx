// src/components/layout/TopNav.jsx
import { NavLink } from 'react-router-dom'
import { BookOpen, Clock, GraduationCap } from 'lucide-react'

const links = [
  { to: '/topics', label: 'Knowledge Base', icon: BookOpen },
  { to: '/sessions', label: 'Sessions', icon: Clock },
  { to: '/exam', label: 'Exam Prep', icon: GraduationCap },
]

export default function TopNav() {
  return (
    <nav
      style={{ height: 'var(--topnav-height)' }}
      className="flex items-center gap-1 px-6 bg-white border-b border-[#e8e5f5] flex-shrink-0"
    >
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
    </nav>
  )
}
