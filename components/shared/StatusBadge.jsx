import { Badge } from '@/components/ui/badge'
import { CONTENT_STATUS } from '@/utils/constants'

const config = {
  [CONTENT_STATUS.PENDING]:  { label: 'Pending',  variant: 'warning' },
  [CONTENT_STATUS.APPROVED]: { label: 'Approved', variant: 'success' },
  [CONTENT_STATUS.REJECTED]: { label: 'Rejected', variant: 'destructive' },
}

export default function StatusBadge({ status }) {
  const { label, variant } = config[status] || { label: status, variant: 'secondary' }
  return <Badge variant={variant}>{label}</Badge>
}
