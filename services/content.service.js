import { sleep } from '@/utils/formatters'
import { getStore, addContent } from '@/lib/mockStore'

export const contentService = {
  async getMyContent(teacherId) {
    await sleep(600)
    return getStore()
      .filter((c) => c.teacherId === teacherId)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  },

  async getMyStats(teacherId) {
    await sleep(400)
    const mine = getStore().filter((c) => c.teacherId === teacherId)
    return {
      total: mine.length,
      pending: mine.filter((c) => c.status === 'pending').length,
      approved: mine.filter((c) => c.status === 'approved').length,
      rejected: mine.filter((c) => c.status === 'rejected').length,
    }
  },

  async uploadContent(data) {
    await sleep(900)
    const newItem = {
      id: `c${Date.now()}`,
      ...data,
      status: 'pending',
      approvedBy: null,
      rejectionReason: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    addContent(newItem)
    return newItem
  },

  async getAllContent() {
    await sleep(700)
    return getStore().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  },

  async getAllStats() {
    await sleep(400)
    const all = getStore()
    return {
      total: all.length,
      pending: all.filter((c) => c.status === 'pending').length,
      approved: all.filter((c) => c.status === 'approved').length,
      rejected: all.filter((c) => c.status === 'rejected').length,
    }
  },

  async getPendingContent() {
    await sleep(600)
    return getStore()
      .filter((c) => c.status === 'pending')
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  },

  async getLiveContent(teacherId) {
    await sleep(500)
    const now = new Date()
    return getStore().filter((c) => {
      if (c.teacherId !== teacherId || c.status !== 'approved') return false
      return now >= new Date(c.startTime) && now <= new Date(c.endTime)
    })
  },
}
