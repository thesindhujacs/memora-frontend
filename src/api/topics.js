// src/api/topics.js
import client from './client.js'

export const getTopicTree = () =>
  client.get('/topics').then((r) => r.data)

export const getTopicContent = (topicId, page = 0, size = 20) =>
  client.get(`/topics/${topicId}/content`, { params: { page, size } }).then((r) => r.data)

export const renameTopic = (topicId, name) =>
  client.patch(`/topics/${topicId}`, { topicName: name }).then((r) => r.data)

export const mergeTopics = (sourceTopicId, targetTopicId) =>
  client.post('/topics/merge', { sourceTopicId, targetTopicId }).then((r) => r.data)
