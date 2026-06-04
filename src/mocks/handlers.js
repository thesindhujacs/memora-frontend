// src/mocks/handlers.js
import { http, HttpResponse } from 'msw'
import { subjects, topics, sessions, contentItems } from './data.js'

export const handlers = [
  // Subjects
  http.get('/api/subjects', () => {
    return HttpResponse.json(subjects)
  }),

  // Topics (optionally filtered by subjectId)
  http.get('/api/topics', ({ request }) => {
    const url = new URL(request.url)
    const subjectId = url.searchParams.get('subjectId')
    const result = subjectId
      ? topics.filter((t) => t.subjectId === subjectId)
      : topics
    return HttpResponse.json(result)
  }),

  // Single topic
  http.get('/api/topics/:id', ({ params }) => {
    const topic = topics.find((t) => t.id === params.id)
    if (!topic) return new HttpResponse(null, { status: 404 })
    return HttpResponse.json(topic)
  }),

  // Sessions
  http.get('/api/sessions', () => {
    const sorted = [...sessions].sort(
      (a, b) => new Date(b.date) - new Date(a.date)
    )
    return HttpResponse.json(sorted)
  }),

  // Single session
  http.get('/api/sessions/:id', ({ params }) => {
    const session = sessions.find((s) => s.id === params.id)
    if (!session) return new HttpResponse(null, { status: 404 })
    return HttpResponse.json(session)
  }),

  // Content items — filterable by topicId or sessionId, paginated
  http.get('/api/content', ({ request }) => {
    const url = new URL(request.url)
    const topicId = url.searchParams.get('topicId')
    const sessionId = url.searchParams.get('sessionId')
    const page = parseInt(url.searchParams.get('page') || '1', 10)
    const limit = parseInt(url.searchParams.get('limit') || '20', 10)

    let results = [...contentItems]
    if (topicId) results = results.filter((c) => c.topicId === topicId)
    if (sessionId) results = results.filter((c) => c.sessionId === sessionId)

    const total = results.length
    const start = (page - 1) * limit
    const paginated = results.slice(start, start + limit)

    return HttpResponse.json({ items: paginated, total, page, limit })
  }),

  // Single content item
  http.get('/api/content/:id', ({ params }) => {
    const item = contentItems.find((c) => c.id === params.id)
    if (!item) return new HttpResponse(null, { status: 404 })
    return HttpResponse.json(item)
  }),

  // Delete content item
  http.delete('/api/content/:id', ({ params }) => {
    const idx = contentItems.findIndex((c) => c.id === params.id)
    if (idx === -1) return new HttpResponse(null, { status: 404 })
    contentItems.splice(idx, 1)
    return new HttpResponse(null, { status: 204 })
  }),

  // Exam — parse syllabus (mock response)
  http.post('/api/exam/parse', async ({ request }) => {
    const body = await request.json()
    const syllabusTopics = [
      'Neural Networks & Deep Learning',
      'Transformers & Attention Mechanisms',
      'Reinforcement Learning',
      'Natural Language Processing',
      'Cryptography Fundamentals',
      'Network Protocols & Security',
      'Public Key Infrastructure',
      'Penetration Testing Methodology',
    ]
    const result = syllabusTopics.map((name) => {
      const matchedTopic = topics.find(
        (t) =>
          name.toLowerCase().includes(t.name.toLowerCase().split(' ')[0]) ||
          t.name.toLowerCase().includes(name.toLowerCase().split(' ')[0])
      )
      const coverage = matchedTopic
        ? Math.round((matchedTopic.itemCount / 8) * 100)
        : Math.floor(Math.random() * 40)
      return { name, coverage, itemCount: matchedTopic?.itemCount ?? 0 }
    })
    return HttpResponse.json({
      examName: body.examName,
      topics: result,
    })
  }),
]
