import { STATUS_CONFIG } from '@/config/status'
import Badge from './Badge'

/**
 * Badge whose label and colour come from src/config/status.js.
 *   <StatusBadge status="pending" />     -> amber "Pending"
 *   <StatusBadge status="accepted" />    -> sage "Accepted"
 * Unknown statuses fall back to a neutral badge showing the raw value.
 */
export default function StatusBadge({ status, className }) {
  const config = STATUS_CONFIG[status] ?? { label: status ?? 'Unknown', tone: 'neutral' }
  return (
    <Badge tone={config.tone} dot className={className}>
      {config.label}
    </Badge>
  )
}
