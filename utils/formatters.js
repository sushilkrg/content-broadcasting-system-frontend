import { SCHEDULE_STATUS } from './constants'

export const getScheduleStatus = (startTime, endTime) => {
  const now = new Date()
  const start = new Date(startTime)
  const end = new Date(endTime)
  if (now < start) return SCHEDULE_STATUS.SCHEDULED
  if (now > end) return SCHEDULE_STATUS.EXPIRED
  return SCHEDULE_STATUS.ACTIVE
}

export const formatDateTime = (dateStr) => {
  if (!dateStr) return '—'
  return new Date(dateStr).toLocaleString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  })
}

export const formatDate = (dateStr) => {
  if (!dateStr) return '—'
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
  })
}

export const formatFileSize = (bytes) => {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export const truncate = (str, n = 40) =>
  str?.length > n ? str.slice(0, n) + '…' : str

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
