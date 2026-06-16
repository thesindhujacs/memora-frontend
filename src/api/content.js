// src/api/content.js
import client from './client.js'

export const saveContent = (data) =>
  client.post('/content/save', data).then((r) => r.data)

export const getAllContent = (page = 0, size = 20) =>
  client.get('/content/all', { params: { page, size } }).then((r) => r.data)

export const getContentById = (id) =>
  client.get(`/content/${id}`).then((r) => r.data)

export const deleteContent = (id) =>
  client.delete(`/content/${id}`).then((r) => r)

export const resurfaceContent = (context) =>
  client
    .get('/content/resurface', { params: { context: encodeURIComponent(context) } })
    .then((r) => r.data)
