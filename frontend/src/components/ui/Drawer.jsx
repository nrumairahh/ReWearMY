import { useEffect } from 'react'
import { X } from 'lucide-react'
import { cn } from '@/utils/cn'

/**
 * Slide-in panel (used for mobile filters). Closes on Escape or backdrop click.
 *   <Drawer open={open} onClose={() => setOpen(false)} title="Filters">…</Drawer>
 * side: 'left' | 'right'
 */
export default function Drawer({ open, onClose, title, side = 'left', children }) {
  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => event.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label={title}>
      <button type="button" aria-label="Close" onClick={onClose} className="absolute inset-0 bg-ink/40" />
      <aside
        className={cn(
          'absolute inset-y-0 flex w-80 max-w-[88%] flex-col bg-surface shadow-card-hover',
          side === 'left' ? 'left-0' : 'right-0',
        )}
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="text-lg">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid size-9 place-items-center rounded-full text-ink-soft hover:bg-sage"
          >
            <X className="size-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto">{children}</div>
      </aside>
    </div>
  )
}
