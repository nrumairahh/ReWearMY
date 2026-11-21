import { cn } from '@/utils/cn'

/** One stylised leaf. */
function Leaf({ className }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <path
        d="M110 10C50 10 14 44 14 92c0 6 .8 11 2.400 16 10-24 28-44 56-58-22 18-37 38-45 60 6 2.600 13 4 21 4 42 0 62-36 62-84V10z"
        fill="currentColor"
      />
    </svg>
  )
}

/**
 * Decorative leaves for hero and auth backgrounds. Purely visual (hidden from
 * screen readers) and ignores clicks. Place inside a `relative overflow-hidden` parent.
 */
export default function LeafDecor({ className }) {
  return (
    <div className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)} aria-hidden="true">
      <Leaf className="absolute -right-10 -top-10 size-56 rotate-12 text-primary/10 md:size-80" />
      <Leaf className="absolute right-24 top-40 size-24 -rotate-45 text-primary/10 md:size-36" />
      <Leaf className="absolute -bottom-12 -left-10 size-48 -rotate-12 text-sage-strong/70 md:size-72" />
    </div>
  )
}
