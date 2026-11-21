import { useId } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/utils/cn'
import FormField from './FormField'
import { controlClass } from './controlStyles'

/**
 * Native dropdown (works well on mobile) styled to match Input.
 *   <Select label="Size" value={size} onChange={(e) => setSize(e.target.value)}>
 *     <option value="">All sizes</option>
 *     <option value="M">M</option>
 *   </Select>
 */
export default function Select({
  label,
  hint,
  error,
  required,
  id,
  className,
  wrapperClassName,
  children,
  ...rest
}) {
  const autoId = useId()
  const selectId = id ?? autoId
  const describedBy = error ? `${selectId}-error` : hint ? `${selectId}-hint` : undefined

  return (
    <FormField
      id={selectId}
      label={label}
      hint={hint}
      error={error}
      required={required}
      className={wrapperClassName}
    >
      <div className="relative">
        <select
          id={selectId}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={controlClass({
            hasError: Boolean(error),
            className: cn('h-11 appearance-none pr-10', className),
          })}
          {...rest}
        >
          {children}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-faint"
          aria-hidden="true"
        />
      </div>
    </FormField>
  )
}
