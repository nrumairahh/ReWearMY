import { cn } from '@/utils/cn'
import { getInitials } from '@/utils/format'

const SIZES = {
  sm: 'size-8 text-xs',
  md: 'size-10 text-sm',
  lg: 'size-14 text-lg',
}

/** Circle with the user's initials. <Avatar name="Aisyah Rahman" size="md" /> */
export default function Avatar({ name, size = 'md', className }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-grid shrink-0 place-items-center rounded-full bg-primary font-semibold text-white',
        SIZES[size],
        className,
      )}
    >
      {getInitials(name)}
    </span>
  )
}
