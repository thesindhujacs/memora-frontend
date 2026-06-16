// src/App.jsx
import { useState, useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import AppLayout from './components/layout/AppLayout.jsx'
import { X } from 'lucide-react'

export default function App() {
  const [show503, setShow503] = useState(false)

  useEffect(() => {
    const handler = () => setShow503(true)
    window.addEventListener('memora:503', handler)
    return () => window.removeEventListener('memora:503', handler)
  }, [])

  return (
    <>
      {show503 && (
        <div className="fixed top-0 inset-x-0 z-[200] flex items-center justify-between gap-3 px-5 py-3 bg-amber-50 border-b border-amber-200 text-[13px] text-amber-800 font-medium">
          <span>⚠️ Some features are temporarily unavailable. Content saving and search may be slower than usual.</span>
          <button
            onClick={() => setShow503(false)}
            className="flex-shrink-0 w-7 h-7 flex items-center justify-center rounded-lg hover:bg-amber-100 transition-colors"
          >
            <X size={15} />
          </button>
        </div>
      )}
      <AppLayout>
        <Outlet />
      </AppLayout>
    </>
  )
}
