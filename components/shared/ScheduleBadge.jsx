import { Badge } from '@/components/ui/badge'
import { getScheduleStatus } from '@/utils/formatters'
import { SCHEDULE_STATUS } from '@/utils/constants'
import { Clock, Zap, XCircle } from 'lucide-react'

const config = {
  [SCHEDULE_STATUS.SCHEDULED]: { label: 'Scheduled', variant: 'secondary', Icon: Clock },
  [SCHEDULE_STATUS.ACTIVE]:    { label: 'Live',       variant: 'success',   Icon: Zap },
  [SCHEDULE_STATUS.EXPIRED]:   { label: 'Expired',    variant: 'outline',   Icon: XCircle },
}

export default function ScheduleBadge({ startTime, endTime }) {
  const status = getScheduleStatus(startTime, endTime)
  const { label, variant, Icon } = config[status]
  return (
    <Badge variant={variant} className="gap-1">
      <Icon className="h-3 w-3" />
      {label}
    </Badge>
  )
}
