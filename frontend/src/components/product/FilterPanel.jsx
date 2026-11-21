import { useState } from 'react'
import { Button } from '@/components/ui'
import { CONDITION_CONFIG } from '@/config/condition'
import { CATEGORIES, SIZES } from '@/config/listings'
import { cn } from '@/utils/cn'

const toggleIn = (list, value) => (list.includes(value) ? list.filter((item) => item !== value) : [...list, value])

function Group({ title, children }) {
  return (
    <fieldset className="flex flex-col gap-2.5 border-b border-line pb-5 last:border-0 last:pb-0">
      <legend className="mb-1 text-sm font-bold text-ink">{title}</legend>
      {children}
    </fieldset>
  )
}

function CheckboxRow({ label, checked, onChange }) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 text-sm text-ink-soft hover:text-ink">
      <input type="checkbox" checked={checked} onChange={onChange} className="size-4 rounded accent-primary" />
      {label}
    </label>
  )
}

/**
 * Min/max boxes. Applies on Enter, or when focus leaves the pair of boxes, so
 * moving from Min to Max doesn't apply half-typed values or refetch per keystroke.
 */
function PriceRange({ minPrice, maxPrice, onChange }) {
  const [draft, setDraft] = useState({ min: minPrice, max: maxPrice })
  const commit = () => {
    if (draft.min !== minPrice || draft.max !== maxPrice) onChange({ minPrice: draft.min, maxPrice: draft.max })
  }
  const onKeyDown = (event) => event.key === 'Enter' && commit()
  const onBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) commit()
  }

  const box = (field, label) => (
    <label className="flex flex-1 flex-col gap-1 text-xs text-ink-faint">
      {label}
      <input
        type="number"
        min="0"
        inputMode="numeric"
        placeholder={field === 'min' ? '0' : 'Any'}
        value={draft[field]}
        onChange={(event) => setDraft((prev) => ({ ...prev, [field]: event.target.value }))}
        onKeyDown={onKeyDown}
        className="h-10 w-full rounded-control border border-line bg-surface px-3 text-sm text-ink focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
      />
    </label>
  )

  return (
    <div className="flex items-end gap-2" onBlur={onBlur}>
      {box('min', 'Min (RM)')}
      <span className="pb-2.5 text-ink-faint" aria-hidden="true">
        –
      </span>
      {box('max', 'Max (RM)')}
    </div>
  )
}

/**
 * Filter controls: category, size, condition and price range.
 * Controlled by the parent so filters can live in the URL.
 *
 *   <FilterPanel filters={filters} onChange={(patch) => update(patch)} onClear={clearAll} hasActive={n > 0} />
 *
 * `filters` shape: { category: [], size: [], condition: [], minPrice: '', maxPrice: '' }
 */
export default function FilterPanel({ filters, onChange, onClear, hasActive, heading = 'Filters', className }) {
  return (
    <div className={cn('flex flex-col gap-5', className)}>
      <div className="flex items-center justify-between">
        <h2 className="text-base md:text-lg">{heading}</h2>
        {hasActive && (
          <Button variant="ghost" size="sm" onClick={onClear} className="-mr-3 h-8 px-3 text-primary">
            Clear all
          </Button>
        )}
      </div>

      <Group title="Category">
        {CATEGORIES.map((category) => (
          <CheckboxRow
            key={category}
            label={category}
            checked={filters.category.includes(category)}
            onChange={() => onChange({ category: toggleIn(filters.category, category) })}
          />
        ))}
      </Group>

      <Group title="Size">
        <div className="flex flex-wrap gap-2">
          {SIZES.map((size) => {
            const active = filters.size.includes(size)
            return (
              <button
                key={size}
                type="button"
                aria-pressed={active}
                onClick={() => onChange({ size: toggleIn(filters.size, size) })}
                className={cn(
                  'h-9 min-w-11 rounded-lg border px-3 text-sm font-medium transition-colors',
                  active
                    ? 'border-primary bg-primary text-white'
                    : 'border-line bg-surface text-ink-soft hover:border-primary hover:text-primary',
                )}
              >
                {size}
              </button>
            )
          })}
        </div>
      </Group>

      <Group title="Condition">
        {Object.entries(CONDITION_CONFIG).map(([value, { label }]) => (
          <CheckboxRow
            key={value}
            label={label}
            checked={filters.condition.includes(value)}
            onChange={() => onChange({ condition: toggleIn(filters.condition, value) })}
          />
        ))}
      </Group>

      <Group title="Price range">
        {/* key remounts the boxes when the URL changes (e.g. "Clear all") so they show the new values */}
        <PriceRange
          key={`${filters.minPrice}-${filters.maxPrice}`}
          minPrice={filters.minPrice}
          maxPrice={filters.maxPrice}
          onChange={onChange}
        />
      </Group>
    </div>
  )
}
