import { cn } from '@/utils/cn'

/**
 * Friendly message for "nothing here" and error situations.
 *   <EmptyState icon={SearchX} title="No results" text="Try fewer filters." action={<Button>Clear</Button>} />
 */
export default function EmptyState({ icon: Icon, title, text, action, className }) {
  return (
    <div
      className={cn(
        'flex flex-col items-center gap-3 rounded-card border border-dashed border-line bg-surface px-6 py-14 text-center',
        className,
      )}
    >
      {Icon && (
        <span className="grid size-14 place-items-center rounded-full bg-sage text-primary">
          <Icon className="size-7" aria-hidden="true" />
        </span>
      )}
      <h3>{title}</h3>
      {text && <p className="max-w-sm text-sm text-ink-soft">{text}</p>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  )
}
