import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, ClipboardList, HeartHandshake, Leaf, Store } from 'lucide-react'
import { EnquirySummary, RecentEnquiries } from '@/components/dashboard'
import { ProductGrid } from '@/components/product'
import { Button, Card, EmptyState, FeatureTile, LeafDecor, SearchBar } from '@/components/ui'
import { useAuth } from '@/hooks/useAuth'
import { useEnquiries } from '@/hooks/useEnquiries'
import { useFavourites } from '@/hooks/useFavourites'
import { useListings } from '@/hooks/useListings'
import { countByStatus } from '@/utils/enquiries'
import { useState } from 'react'

const QUICK_ACCESS = [
  { icon: Store, title: 'Browse marketplace', text: 'Find pre-loved pieces.', to: '/marketplace' },
  { icon: ClipboardList, title: 'My enquiries', text: 'Track your reservations.', to: '/enquiries' },
  { icon: HeartHandshake, title: 'Make a donation', text: 'Give clothes to NGOs.', soon: true },
  { icon: Leaf, title: 'View impact', text: 'See what reuse adds up to.', soon: true },
]

function SectionHeading({ title, action }) {
  return (
    <div className="mb-4 flex items-center justify-between gap-3">
      <h2 className="text-xl md:text-2xl">{title}</h2>
      {action}
    </div>
  )
}

/** Saved (hearted) items. Only mounted when there are some, so it never fetches for nothing. */
function SavedItems({ ids }) {
  const { listings, loading } = useListings({ ids })
  if (loading) return <p className="text-ink-soft">Loading saved items…</p>
  return <ProductGrid listings={listings.slice(0, 4)} className="md:grid-cols-4 xl:grid-cols-4" />
}

/** First name for the greeting: "Aisyah Rahman" -> "Aisyah", or the part of the email before "@". */
function getFirstName(user) {
  const full = user?.user_metadata?.full_name?.trim()
  if (full) return full.split(/\s+/)[0]
  return user?.email?.split('@')[0] ?? 'there'
}

export default function DashboardPage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { enquiries, loading: enquiriesLoading, error: enquiriesError } = useEnquiries(true)
  const { favourites } = useFavourites()
  const [query, setQuery] = useState('')

  const counts = countByStatus(enquiries)
  const search = (text) => {
    const trimmed = text.trim()
    navigate(trimmed ? `/marketplace?q=${encodeURIComponent(trimmed)}` : '/marketplace')
  }

  return (
    <div className="flex flex-col gap-10">
      {/* Greeting + search */}
      <header className="flex flex-col gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl">Hello, {getFirstName(user)}!</h1>
          <p className="mt-1.5 text-ink-soft">Find your next favourite outfit.</p>
        </div>
        <SearchBar
          value={query}
          onChange={setQuery}
          onSubmit={search}
          placeholder="Search for clothing…"
          className="max-w-2xl"
        />
      </header>

      {/* Banner */}
      <section
        aria-label="Shop secondhand"
        className="relative overflow-hidden rounded-card bg-primary p-6 text-white md:p-10"
      >
        <LeafDecor className="opacity-40" />
        <div className="relative flex max-w-md flex-col items-start gap-4">
          <h2 className="text-2xl text-white md:text-4xl">
            Shop Secondhand,
            <br />
            Shop Sustainably
          </h2>
          <p className="text-white/80">Every piece you reuse is one less in the landfill.</p>
          <Button to="/marketplace" variant="secondary" rightIcon={ArrowRight}>
            Browse now
          </Button>
        </div>
      </section>

      {/* Quick access */}
      <section aria-labelledby="quick-access">
        <h2 id="quick-access" className="mb-4 text-xl md:text-2xl">
          Quick access
        </h2>
        <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {QUICK_ACCESS.map((item) => (
            <li key={item.title}>
              <FeatureTile {...item} />
            </li>
          ))}
        </ul>
      </section>

      {/* Enquiries */}
      <section aria-labelledby="enquiries-heading">
        <SectionHeading
          title="Your enquiries"
          action={
            <Button to="/enquiries" variant="ghost" size="sm" rightIcon={ArrowRight}>
              View all
            </Button>
          }
        />
        {enquiriesError ? (
          <Card className="text-sm text-danger" role="alert">
            We couldn’t load your enquiries right now.
          </Card>
        ) : (
          <div className="flex flex-col gap-5">
            <EnquirySummary counts={counts} loading={enquiriesLoading} />
            {!enquiriesLoading && enquiries.length === 0 ? (
              <EmptyState
                icon={ClipboardList}
                title="No enquiries yet"
                text="When you ask a seller about an item, it will show up here."
                action={<Button to="/marketplace">Find something you like</Button>}
              />
            ) : (
              !enquiriesLoading && <RecentEnquiries enquiries={enquiries.slice(0, 3)} />
            )}
          </div>
        )}
      </section>

      {/* Saved items */}
      <section id="saved" aria-labelledby="saved-heading">
        <SectionHeading title="Saved items" />
        {favourites.length === 0 ? (
          <Card className="text-sm text-ink-soft">
            Tap the heart on any item in the{' '}
            <Link to="/marketplace" className="font-semibold text-primary hover:underline">
              marketplace
            </Link>{' '}
            to keep it here for later.
          </Card>
        ) : (
          <SavedItems ids={favourites} />
        )}
      </section>
    </div>
  )
}
