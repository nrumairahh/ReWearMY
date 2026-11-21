import { cn } from '@/utils/cn'

const TONES = {
  sage: 'bg-sage text-primary',
  solid: 'bg-primary text-white',
  warning: 'bg-warning-soft text-warning',
  danger: 'bg-danger-soft text-danger',
  neutral: 'bg-canvas text-ink-soft ring-1 ring-inset ring-line',
}

/**
 * Small pill label. For enquiry/listing statuses use <StatusBadge /> instead.
 *   <Badge tone="warning" dot>Pending</Badge>
 *   <Badge tone="sage" icon={Sparkles}>AI-assisted</Badge>
 */
export default function Badge({ tone = 'sage', icon: Icon, dot = false, className, children }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold',
        TONES[tone],
        className,
      )}
    >
      {dot && <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />}
      {Icon && <Icon className="size-3.5" aria-hidden="true" />}
      {children}
    </span>
  )
}
