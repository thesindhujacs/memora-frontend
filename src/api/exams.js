// src/api/exams.js
import client from './client.js'

export const createExam = (examName, syllabus) =>
  client.post('/exams', { examName, syllabus }).then((r) => r.data)

export const getExams = () =>
  client.get('/exams').then((r) => r.data)

export const getExamCoverage = (examId) =>
  client.get(`/exams/${examId}/coverage`).then((r) => r.data)

export const setActiveExam = (examId, active) =>
  client.patch(`/exams/${examId}/active`, { active }).then((r) => r.data)
