import { cn } from '@/utils/cn'

const PADDING = {
  none: '',
  sm: 'p-4',
  md: 'p-5 md:p-6',
  lg: 'p-6 md:p-8',
}

/**
 * Rounded white panel with a soft border and shadow.
 *   <Card>…</Card>
 *   <Card padding="none" hoverable className="overflow-hidden">…</Card>   (image-first cards)
 *   <Card as="article">…</Card>
 */
export default function Card({
  as: Tag = 'div',
  padding = 'md',
  hoverable = false,
  className,
  children,
  ...rest
}) {
  return (
    <Tag
      className={cn(
        'rounded-card border border-line bg-surface shadow-card',
        PADDING[padding],
        hoverable && 'transition duration-200 hover:-translate-y-0.5 hover:shadow-card-hover',
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  )
}
