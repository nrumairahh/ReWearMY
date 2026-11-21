import { Link } from 'react-router-dom'
import { Leaf } from 'lucide-react'
import { cn } from '@/utils/cn'
import { SITE } from '@/config/navigation'

/** ReWearMY wordmark. Pass tone="light" on dark/green backgrounds. */
export default function Logo({ tone = 'dark', onClick, className }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      className={cn('inline-flex items-center gap-2 text-lg font-extrabold tracking-tight', className)}
      aria-label={`${SITE.name} home`}
    >
      <span
        className={cn(
          'grid size-8 place-items-center rounded-lg',
          tone === 'light' ? 'bg-sage text-primary' : 'bg-primary text-white',
        )}
      >
        <Leaf className="size-4.5" aria-hidden="true" />
      </span>
      <span className={tone === 'light' ? 'text-white' : 'text-primary'}>
        ReWear<span className="font-bold opacity-70">MY</span>
      </span>
    </Link>
  )
}
