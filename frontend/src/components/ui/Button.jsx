import { Link } from 'react-router-dom'
import { Loader2 } from 'lucide-react'
import { cn } from '@/utils/cn'

const VARIANTS = {
  primary: 'bg-primary text-white hover:bg-primary-hover active:bg-primary-active',
  secondary: 'bg-sage text-primary hover:bg-sage-strong',
  outline: 'border border-primary text-primary hover:bg-sage',
  ghost: 'text-ink hover:bg-sage hover:text-primary',
  danger: 'bg-danger-soft text-danger hover:bg-danger hover:text-white',
}

const SIZES = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-6 text-sm',
  lg: 'h-12 px-8 text-base',
}

/**
 * One button for the whole app.
 *
 *   <Button>Save</Button>                                   primary action
 *   <Button variant="secondary">Cancel</Button>             secondary action
 *   <Button to="/marketplace">Browse</Button>               renders a router <Link>
 *   <Button href="https://…">External</Button>              renders a plain <a>
 *   <Button leftIcon={Send} loading={saving}>Send</Button>  icon + spinner state
 *
 * variant: primary | secondary | outline | ghost | danger     size: sm | md | lg
 */
export default function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  to,
  href,
  type = 'button',
  disabled = false,
  className,
  children,
  ...rest
}) {
  const classes = cn(
    'inline-flex select-none items-center justify-center gap-2 rounded-xl font-semibold transition-colors',
    'disabled:cursor-not-allowed disabled:opacity-50',
    VARIANTS[variant],
    SIZES[size],
    fullWidth && 'w-full',
    className,
  )

  const content = (
    <>
      {loading ? (
        <Loader2 className="size-4 animate-spin" aria-hidden="true" />
      ) : (
        LeftIcon && <LeftIcon className="size-4" aria-hidden="true" />
      )}
      {children}
      {!loading && RightIcon && <RightIcon className="size-4" aria-hidden="true" />}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {content}
      </a>
    )
  }

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {content}
    </button>
  )
}
