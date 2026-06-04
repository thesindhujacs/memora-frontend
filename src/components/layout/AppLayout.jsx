// src/components/layout/AppLayout.jsx
import TopNav from './TopNav.jsx'
import TopicsSidebar from './TopicsSidebar.jsx'
import SessionsSidebar from './SessionsSidebar.jsx'

export default function AppLayout({ children }) {
  return (
    <div className="flex h-screen overflow-hidden bg-[#f8f7ff]">
      {/* Fixed Left Sidebar */}
      <aside
        style={{ width: 'var(--sidebar-width)', minWidth: 'var(--sidebar-width)' }}
        className="flex flex-col h-full bg-white border-r border-[#e8e5f5] overflow-hidden"
      >
        {/* Brand */}
        <div className="flex items-center gap-2.5 px-5 py-4 border-b border-[#e8e5f5]">
          <div className="w-7 h-7 rounded-lg bg-[#5b47e0] flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="4" cy="4" r="2.5" fill="white" fillOpacity="0.9"/>
              <circle cx="12" cy="4" r="2.5" fill="white" fillOpacity="0.6"/>
              <circle cx="4" cy="12" r="2.5" fill="white" fillOpacity="0.6"/>
              <circle cx="12" cy="12" r="2.5" fill="white" fillOpacity="0.35"/>
            </svg>
          </div>
          <span className="text-[15px] font-semibold tracking-tight text-[#1a1523]">Memora</span>
        </div>

        {/* Topics section */}
        <div className="flex-1 overflow-y-auto min-h-0">
          <div className="px-4 pt-4 pb-1">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[#9b93c4] px-1 mb-2">
              Topics
            </p>
          </div>
          <TopicsSidebar />
        </div>

        {/* Divider */}
        <div className="mx-4 border-t border-[#e8e5f5]" />

        {/* Sessions section */}
        <div className="flex-1 overflow-y-auto min-h-0">
          <div className="px-4 pt-4 pb-1">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[#9b93c4] px-1 mb-2">
              Sessions
            </p>
          </div>
          <SessionsSidebar />
        </div>
      </aside>

      {/* Main content */}
      <div className="flex flex-col flex-1 overflow-hidden">
        <TopNav />
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
