import { sleep } from '@/utils/formatters'
import { updateContentStatus } from '@/lib/mockStore'

export const approvalService = {
  async approveContent(contentId, approverName) {
    await sleep(600)
    return updateContentStatus(contentId, 'approved', { approvedBy: approverName })
  },

  async rejectContent(contentId, reason) {
    await sleep(600)
    return updateContentStatus(contentId, 'rejected', { rejectionReason: reason })
  },
}
