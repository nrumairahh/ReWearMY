import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SearchX, SlidersHorizontal, TriangleAlert, X } from 'lucide-react'
import { PageHeader } from '@/components/layout'
import { FilterPanel, ProductCardSkeleton, ProductGrid } from '@/components/product'
import { Button, Container, Drawer, EmptyState, SearchBar, Select } from '@/components/ui'
import { CONDITION_CONFIG } from '@/config/condition'
import { DEFAULT_SORT, PAGE_SIZE, SORT_OPTIONS } from '@/config/listings'
import { useListings } from '@/hooks/useListings'

// ---- URL <-> filters ------------------------------------------------------
// Filters live in the URL (/marketplace?category=Tops&size=M) so results can be
// shared, bookmarked and survive the browser Back button.

function readFilters(searchParams) {
  return {
    search: searchParams.get('q') ?? '',
    category: searchParams.getAll('category'),
    size: searchParams.getAll('size'),
    condition: searchParams.getAll('condition'),
    minPrice: searchParams.get('min') ?? '',
    maxPrice: searchParams.get('max') ?? '',
    sort: searchParams.get('sort') ?? DEFAULT_SORT,
  }
}

function writeFilters(filters) {
  const next = new URLSearchParams()
  if (filters.search.trim()) next.set('q', filters.search.trim())
  filters.category.forEach((value) => next.append('category', value))
  filters.size.forEach((value) => next.append('size', value))
  filters.condition.forEach((value) => next.append('condition', value))
  if (filters.minPrice !== '') next.set('min', filters.minPrice)
  if (filters.maxPrice !== '') next.set('max', filters.maxPrice)
  if (filters.sort !== DEFAULT_SORT) next.set('sort', filters.sort)
  return next
}

const countActive = (f) =>
  f.category.length + f.size.length + f.condition.length + (f.minPrice !== '' || f.maxPrice !== '' ? 1 : 0)

/** Small removable tags above the grid, one per active filter. */
function buildChips(filters, update) {
  const chips = []
  if (filters.search.trim()) chips.push({ key: 'q', label: `“${filters.search.trim()}”`, remove: () => update({ search: '' }) })
  filters.category.forEach((value) =>
    chips.push({ key: `c-${value}`, label: value, remove: () => update({ category: filters.category.filter((v) => v !== value) }) }),
  )
  filters.size.forEach((value) =>
    chips.push({ key: `s-${value}`, label: `Size ${value}`, remove: () => update({ size: filters.size.filter((v) => v !== value) }) }),
  )
  filters.condition.forEach((value) =>
    chips.push({
      key: `d-${value}`,
      label: CONDITION_CONFIG[value]?.label ?? value,
      remove: () => update({ condition: filters.condition.filter((v) => v !== value) }),
    }),
  )
  if (filters.minPrice !== '' || filters.maxPrice !== '') {
    chips.push({
      key: 'price',
      label: `RM ${filters.minPrice || 0} – ${filters.maxPrice || 'any'}`,
      remove: () => update({ minPrice: '', maxPrice: '' }),
    })
  }
  return chips
}

export default function MarketplacePage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const filters = useMemo(() => readFilters(searchParams), [searchParams])
  const [filtersOpen, setFiltersOpen] = useState(false)

  const { listings, loading, error } = useListings(filters)

  const update = (patch) => setSearchParams(writeFilters({ ...filters, ...patch }))
  const clearAll = () => setSearchParams(filters.sort === DEFAULT_SORT ? {} : writeFilters({ ...readFilters(new URLSearchParams()), sort: filters.sort }))

  // "Show more": the count resets whenever the filters change.
  const filterKey = searchParams.toString()
  const [paging, setPaging] = useState({ key: filterKey, count: PAGE_SIZE })
  const visibleCount = paging.key === filterKey ? paging.count : PAGE_SIZE
  const visible = listings.slice(0, visibleCount)

  const activeCount = countActive(filters)
  const chips = buildChips(filters, update)
  const hasAnyFilter = chips.length > 0

  const panel = (
    <FilterPanel filters={filters} onChange={update} onClear={clearAll} hasActive={activeCount > 0} />
  )

  return (
    <Container size="xl" className="py-8 md:py-10">
      <PageHeader title="Marketplace" description="Browse pre-loved clothing from sellers across Malaysia." />

      {/* Search + sort + (mobile) filter button */}
      <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center">
        {/* key remounts the box when the URL search changes (e.g. chip removed) so the text stays in sync */}
        <SearchBarFromUrl key={filters.search} initial={filters.search} onSubmit={(search) => update({ search })} />
        <div className="flex gap-3">
          <Button
            variant="outline"
            leftIcon={SlidersHorizontal}
            onClick={() => setFiltersOpen(true)}
            className="h-12 flex-1 lg:hidden"
          >
            Filters{activeCount > 0 ? ` (${activeCount})` : ''}
          </Button>
          <Select
            aria-label="Sort by"
            value={filters.sort}
            onChange={(event) => update({ sort: event.target.value })}
            wrapperClassName="flex-1 md:w-52 md:flex-none"
            className="h-12"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[16rem_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-24 rounded-card border border-line bg-surface p-5 shadow-card">{panel}</div>
        </aside>

        <section aria-live="polite">
          {hasAnyFilter && (
            <ul className="mb-4 flex flex-wrap gap-2">
              {chips.map((chip) => (
                <li key={chip.key}>
                  <button
                    type="button"
                    onClick={chip.remove}
                    aria-label={`Remove filter ${chip.label}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-sage px-3 py-1.5 text-sm font-medium text-primary hover:bg-sage-strong"
                  >
                    {chip.label}
                    <X className="size-3.5" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}

          {!loading && !error && (
            <p className="mb-4 text-sm text-ink-soft">
              {listings.length === 0 ? 'No items found' : `${listings.length} ${listings.length === 1 ? 'item' : 'items'}`}
            </p>
          )}

          {error ? (
            <EmptyState
              icon={TriangleAlert}
              title="We couldn’t load the listings"
              text="Please check your connection and try again."
              action={<Button onClick={() => window.location.reload()}>Try again</Button>}
            />
          ) : loading ? (
            <ul className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }, (_, index) => (
                <li key={index}>
                  <ProductCardSkeleton />
                </li>
              ))}
            </ul>
          ) : listings.length === 0 ? (
            <EmptyState
              icon={SearchX}
              title="No clothing matches your search"
              text="Try removing a filter or searching for something different."
              action={hasAnyFilter && <Button onClick={() => setSearchParams({})}>Clear all filters</Button>}
            />
          ) : (
            <>
              <ProductGrid listings={visible} className="lg:grid-cols-2 xl:grid-cols-3" />
              {visible.length < listings.length && (
                <div className="mt-8 flex justify-center">
                  <Button
                    variant="outline"
                    onClick={() => setPaging({ key: filterKey, count: visibleCount + PAGE_SIZE })}
                  >
                    Show more ({listings.length - visible.length} left)
                  </Button>
                </div>
              )}
            </>
          )}
        </section>
      </div>

      <Drawer open={filtersOpen} onClose={() => setFiltersOpen(false)} title="Filters">
        <div className="p-5">
          <FilterPanel
            filters={filters}
            onChange={update}
            onClear={clearAll}
            hasActive={activeCount > 0}
            heading="Refine results"
          />
        </div>
        <div className="sticky bottom-0 border-t border-line bg-surface p-4">
          <Button fullWidth onClick={() => setFiltersOpen(false)}>
            {loading ? 'Show results' : `Show ${listings.length} ${listings.length === 1 ? 'item' : 'items'}`}
          </Button>
        </div>
      </Drawer>
    </Container>
  )
}

/** Holds the typed text locally and sends it up on submit. */
function SearchBarFromUrl({ initial, onSubmit }) {
  const [text, setText] = useState(initial)
  return (
    <SearchBar
      value={text}
      onChange={setText}
      onSubmit={onSubmit}
      placeholder="Search by name, brand or category…"
      className="flex-1"
    />
  )
}
