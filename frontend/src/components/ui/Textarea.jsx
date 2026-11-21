import { useId } from 'react'
import { cn } from '@/utils/cn'
import FormField from './FormField'
import { controlClass } from './controlStyles'

/** Multi-line input, e.g. the message in a buyer enquiry. Same props as <Input />. */
export default function Textarea({
  label,
  hint,
  error,
  required,
  id,
  rows = 4,
  className,
  wrapperClassName,
  ...rest
}) {
  const autoId = useId()
  const areaId = id ?? autoId
  const describedBy = error ? `${areaId}-error` : hint ? `${areaId}-hint` : undefined

  return (
    <FormField
      id={areaId}
      label={label}
      hint={hint}
      error={error}
      required={required}
      className={wrapperClassName}
    >
      <textarea
        id={areaId}
        rows={rows}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={controlClass({ hasError: Boolean(error), className: cn('resize-y py-3', className) })}
        {...rest}
      />
    </FormField>
  )
}
