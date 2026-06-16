// src/main.jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import App from './App.jsx'
import TopicsPage from './pages/TopicsPage.jsx'
import SessionsPage from './pages/SessionsPage.jsx'
import ExamPage from './pages/ExamPage.jsx'
import { ToastProvider } from './components/ui/Toast.jsx'
import './index.css'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 1000 * 60 * 5,
    },
  },
  // Global error handler: show banner on 503
  // (handled per-component; global handler wired via onError in QueryCache)
})

// Global 503 banner state — lifted to module level, injected via event
let _show503 = false
export function getShow503() { return _show503 }

queryClient.getQueryCache().config.onError = (error) => {
  if (error?.response?.status === 503) {
    window.dispatchEvent(new CustomEvent('memora:503'))
  }
}

async function enableMocking() {
  if (import.meta.env.DEV) {
    const { worker } = await import('./mocks/browser.js')
    return worker.start({ onUnhandledRequest: 'bypass' })
  }
}

enableMocking().then(() => {
  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <QueryClientProvider client={queryClient}>
        <ToastProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<App />}>
                <Route index element={<Navigate to="/topics" replace />} />
                <Route path="topics" element={<TopicsPage />} />
                <Route path="sessions" element={<SessionsPage />} />
                <Route path="exam" element={<ExamPage />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </ToastProvider>
      </QueryClientProvider>
    </React.StrictMode>
  )
})
