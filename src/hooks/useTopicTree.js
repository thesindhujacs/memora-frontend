// src/hooks/useTopicTree.js
import { useQuery } from '@tanstack/react-query'
import { getTopicTree } from '../api/topics.js'

export function useTopicTree() {
  return useQuery({
    queryKey: ['topics-tree'],
    queryFn: getTopicTree,
    staleTime: 1000 * 60 * 2,
  })
}
