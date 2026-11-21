import { cn } from '@/utils/cn'

const SIZES = {
  sm: 'max-w-3xl', //  768px – forms, auth, article text
  md: 'max-w-5xl', // 1024px – product details
  lg: 'max-w-6xl', // 1152px – default
  xl: 'max-w-7xl', // 1280px – marketplace grids, dashboards
}

/**
 * Centres content and applies responsive side padding (16px mobile, 24px tablet, 32px desktop).
 * <Container size="xl">…</Container>
 */
export default function Container({ as: Tag = 'div', size = 'lg', className, children, ...rest }) {
  return (
    <Tag className={cn('mx-auto w-full px-4 sm:px-6 lg:px-8', SIZES[size], className)} {...rest}>
      {children}
    </Tag>
  )
}
