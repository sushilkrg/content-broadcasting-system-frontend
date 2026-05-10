import { MOCK_CONTENT } from './mockData.js'

// Single in-memory store shared across all services during a session
let store = [...MOCK_CONTENT]

export function getStore() {
  return store
}

export function setStore(newStore) {
  store = newStore
}

export function updateContentStatus(contentId, status, extra = {}) {
  const idx = store.findIndex((c) => c.id === contentId)
  if (idx === -1) throw new Error('Content not found')
  store[idx] = {
    ...store[idx],
    status,
    ...extra,
    updatedAt: new Date().toISOString(),
  }
  return store[idx]
}

export function addContent(item) {
  store = [item, ...store]
  return item
}
