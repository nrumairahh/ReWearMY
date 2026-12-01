import { useState } from 'react'
import { Shirt, Store } from 'lucide-react'
import { PageHeader } from '@/components/layout'
import { Button, Card, EmptyState, Input, StatusBadge } from '@/components/ui'
import { formatPrice } from '@/utils/format'
import { getMyListings, setListingStatus, updateListing } from '@/services/clothingService'
import { useAsync } from '@/hooks/useAsync'

/** One listing with inline edit and withdraw / mark-sold actions. */
function ListingRow({ item, onChanged }) {
  const { listing } = item
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState({ price: String(listing.price), quantity: String(listing.quantity) })
  const [busy, setBusy] = useState('')
  const [error, setError] = useState('')
  const active = listing.status === 'active'

  const run = async (name, task) => {
    setBusy(name)
    setError('')
    try {
      await task()
      onChanged()
      setEditing(false)
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy('')
    }
  }

  return (
    <Card as="article" className="flex flex-col gap-4 sm:flex-row">
      <div className="grid size-24 shrink-0 place-items-center overflow-hidden rounded-control bg-sage text-primary/40">
        {item.photos.front ? (
          <img src={item.photos.front} alt={listing.title} className="size-full object-cover" />
        ) : (
          <Shirt className="size-9" strokeWidth={1.25} aria-hidden="true" />
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="truncate text-base">{listing.title}</h3>
            <p className="text-sm text-ink-soft">
              <span className="font-semibold text-primary">{formatPrice(listing.price)}</span> · {listing.quantity} piece{listing.quantity === 1 ? '' : 's'} · Size {item.size}
            </p>
          </div>
          <StatusBadge status={listing.status} />
        </div>

        {editing ? (
          <div className="grid gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
            <Input label="Price (RM)" type="number" min="1" value={draft.price} onChange={(e) => setDraft({ ...draft, price: e.target.value })} />
            <Input label="Pieces" type="number" min="1" value={draft.quantity} onChange={(e) => setDraft({ ...draft, quantity: e.target.value })} />
            <div className="flex gap-2">
              <Button size="sm" loading={busy === 'save'} onClick={() => run('save', () => updateListing(item.id, draft))}>
                Save
              </Button>
              <Button size="sm" variant="ghost" onClick={() => setEditing(false)}>
                Cancel
              </Button>
            </div>
          </div>
        ) : (
          active && (
            <div className="flex flex-wrap gap-2">
              <Button size="sm" variant="secondary" onClick={() => setEditing(true)}>
                Edit
              </Button>
              <Button size="sm" variant="secondary" loading={busy === 'sold'} onClick={() => run('sold', () => setListingStatus(item.id, 'sold'))}>
                Mark as sold
              </Button>
              <Button size="sm" variant="danger" loading={busy === 'withdraw'} onClick={() => run('withdraw', () => setListingStatus(item.id, 'withdrawn'))}>
                Withdraw
              </Button>
            </div>
          )
        )}

        {error && (
          <p role="alert" className="text-sm text-danger">
            {error}
          </p>
        )}
      </div>
    </Card>
  )
}

/** Seller's resale listings: view, edit, withdraw and mark as sold. */
export default function MyListingsPage() {
  const listings = useAsync(() => getMyListings(), [])

  return (
    <>
      <PageHeader
        title="My resale listings"
        description="Edit, withdraw or mark your listings as sold."
        actions={
          <Button to="/sell/capture" variant="outline">
            Add an item
          </Button>
        }
      />

      {listings.error ? (
        <EmptyState title="We couldn’t load your listings" text={listings.error.message} action={<Button onClick={listings.reload}>Try again</Button>} />
      ) : listings.loading ? (
        <ul className="flex flex-col gap-4" role="status" aria-label="Loading listings">
          {[0, 1].map((key) => (
            <li key={key} className="h-32 animate-pulse rounded-card bg-sage" />
          ))}
        </ul>
      ) : listings.data.length === 0 ? (
        <EmptyState
          icon={Store}
          title="No resale listings yet"
          text="Capture an item, check its condition and choose ReSell to publish it here."
          action={<Button to="/sell/capture">Capture an item</Button>}
        />
      ) : (
        <ul className="flex flex-col gap-4">
          {listings.data.map((item) => (
            <li key={item.id}>
              <ListingRow item={item} onChanged={listings.reload} />
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
