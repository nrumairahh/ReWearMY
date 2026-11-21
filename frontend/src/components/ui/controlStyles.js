import { cn } from '@/utils/cn'

/** Shared look for Input, Select and Textarea so every form control matches. */
export function controlClass({ hasError = false, className } = {}) {
  return cn(
    'w-full rounded-control border bg-surface px-4 text-sm text-ink transition-colors',
    'placeholder:text-ink-faint focus:outline-none focus:ring-2',
    'disabled:cursor-not-allowed disabled:bg-canvas disabled:text-ink-faint',
    hasError
      ? 'border-danger focus:border-danger focus:ring-danger/25'
      : 'border-line hover:border-sage-strong focus:border-primary focus:ring-primary/25',
    className,
  )
}
