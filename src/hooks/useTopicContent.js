// src/hooks/useTopicContent.js
import { useQuery } from '@tanstack/react-query'
import { getTopicContent } from '../api/topics.js'

export function useTopicContent(topicId, page = 0, size = 20) {
  return useQuery({
    queryKey: ['topic-content', topicId, page],
    queryFn: () => getTopicContent(topicId, page, size),
    enabled: !!topicId,
    keepPreviousData: true,
  })
}
