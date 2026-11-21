import { Search, X } from 'lucide-react'
import { cn } from '@/utils/cn'
import Button from './Button'

/**
 * Pill-shaped search box with clear button and submit button.
 * Controlled: you own the text, so the Marketplace can sync it with the URL later.
 *
 *   const [query, setQuery] = useState('')
 *   <SearchBar value={query} onChange={setQuery} onSubmit={(q) => runSearch(q)} />
 *
 * Pressing Enter or the Search button calls onSubmit(value); clearing calls onSubmit('').
 */
export default function SearchBar({
  value,
  onChange,
  onSubmit,
  placeholder = 'Search clothing, brands, styles…',
  buttonLabel = 'Search',
  className,
  ...rest
}) {
  const handleSubmit = (event) => {
    event.preventDefault()
    onSubmit?.(value)
  }

  const handleClear = () => {
    onChange('')
    onSubmit?.('')
  }

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className={cn(
        'flex h-12 items-center gap-2 rounded-xl border border-line bg-surface pl-4 pr-1.5 shadow-card transition',
        'focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/25',
        className,
      )}
    >
      <Search className="size-5 shrink-0 text-ink-faint" aria-hidden="true" />
      <input
        type="search"
        aria-label="Search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="min-w-0 flex-1 bg-transparent text-sm text-ink placeholder:text-ink-faint focus:outline-none [&::-webkit-search-cancel-button]:hidden"
        {...rest}
      />
      {value && (
        <button
          type="button"
          onClick={handleClear}
          aria-label="Clear search"
          className="grid size-8 shrink-0 place-items-center rounded-lg text-ink-soft transition-colors hover:bg-sage hover:text-primary"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      )}
      <Button type="submit" size="sm" className="rounded-lg">
        {buttonLabel}
      </Button>
    </form>
  )
}
