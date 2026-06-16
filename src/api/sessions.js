// src/api/sessions.js
import client from './client.js'

export const getSessions = () =>
  client.get('/sessions').then((r) => r.data)

export const getSessionContent = (sessionId) =>
  client.get(`/sessions/${sessionId}/content`).then((r) => r.data)

export const startSession = () =>
  client.post('/sessions/start').then((r) => r.data)

export const endSession = (sessionId) =>
  client.post(`/sessions/${sessionId}/end`).then((r) => r.data)
