import { CONDITION_CONFIG } from '@/config/condition'
import { Badge } from '@/components/ui'

/**
 * Badge for a clothing condition grade. Labels/colours live in src/config/condition.js.
 *   <ConditionBadge condition="like_new" />
 */
export default function ConditionBadge({ condition, className }) {
  const config = CONDITION_CONFIG[condition]
  if (!config) return null
  return (
    <Badge tone={config.tone} className={className}>
      {config.label}
    </Badge>
  )
}
