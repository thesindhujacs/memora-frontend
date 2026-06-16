// src/hooks/useSessions.js
import { useQuery } from '@tanstack/react-query'
import { getSessions, getSessionContent } from '../api/sessions.js'

export function useSessions() {
  return useQuery({
    queryKey: ['sessions'],
    queryFn: getSessions,
    staleTime: 1000 * 60 * 2,
  })
}

export function useSessionContent(sessionId) {
  return useQuery({
    queryKey: ['session-content', sessionId],
    queryFn: () => getSessionContent(sessionId),
    enabled: !!sessionId,
  })
}
