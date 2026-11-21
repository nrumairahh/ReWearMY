import { useId } from 'react'
import { cn } from '@/utils/cn'
import FormField from './FormField'
import { controlClass } from './controlStyles'

/**
 * Text input with label, hint, error message and optional leading icon.
 *   <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
 *   <Input label="Password" error="At least 8 characters" />
 * Any other prop (name, placeholder, autoComplete, …) goes straight to <input>.
 */
export default function Input({
  label,
  hint,
  error,
  required,
  leftIcon: LeftIcon,
  id,
  className,
  wrapperClassName,
  ...rest
}) {
  const autoId = useId()
  const inputId = id ?? autoId
  const describedBy = error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined

  return (
    <FormField
      id={inputId}
      label={label}
      hint={hint}
      error={error}
      required={required}
      className={wrapperClassName}
    >
      <div className="relative">
        {LeftIcon && (
          <LeftIcon
            className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-faint"
            aria-hidden="true"
          />
        )}
        <input
          id={inputId}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={controlClass({
            hasError: Boolean(error),
            className: cn('h-11', LeftIcon && 'pl-10', className),
          })}
          {...rest}
        />
      </div>
    </FormField>
  )
}
