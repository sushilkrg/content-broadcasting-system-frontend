export const ROLES = {
  TEACHER: 'teacher',
  PRINCIPAL: 'principal',
}

export const CONTENT_STATUS = {
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
}

export const SCHEDULE_STATUS = {
  SCHEDULED: 'scheduled',
  ACTIVE: 'active',
  EXPIRED: 'expired',
}

export const SUBJECTS = [
  'Mathematics',
  'Science',
  'English',
  'History',
  'Geography',
  'Physics',
  'Chemistry',
  'Biology',
  'Computer Science',
  'Art',
  'Music',
  'Physical Education',
]

export const ALLOWED_FILE_TYPES = ['image/jpeg', 'image/png', 'image/gif']
export const ALLOWED_FILE_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.gif']
export const MAX_FILE_SIZE = 10 * 1024 * 1024 // 10MB

export const ITEMS_PER_PAGE = 10

export const POLL_INTERVAL = 30000 // 30 seconds
