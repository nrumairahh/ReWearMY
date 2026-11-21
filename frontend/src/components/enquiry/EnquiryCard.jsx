import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CalendarDays, MessageSquareQuote, Shirt, Store } from 'lucide-react'
import { Button, Card, StatusBadge } from '@/components/ui'
import { formatDate, formatPrice } from '@/utils/format'

/**
 * One enquiry / reservation in the buyer's list.
 *
 *   <EnquiryCard enquiry={enquiry} onCancel={(id) => cancel(id)} />
 *
 * `onCancel` must return a promise; the card shows the saving state and any error itself.
 * Only pending enquiries can be cancelled.
 */
export default function EnquiryCard({ enquiry, onCancel }) {
  const { id, listing, message, status, sellerNote, createdAt } = enquiry
  const [confirming, setConfirming] = useState(false)
  const [cancelling, setCancelling] = useState(false)
  const [error, setError] = useState('')

  const handleCancel = async () => {
    setCancelling(true)
    setError('')
    try {
      await onCancel(id)
    } catch (err) {
      setError(err.message)
      setCancelling(false)
    }
  }

  return (
    <Card as="article" className="flex flex-col gap-4 sm:flex-row">
      <Link
        to={`/marketplace/${listing.id}`}
        aria-label={`View ${listing.title}`}
        className="grid size-20 shrink-0 place-items-center overflow-hidden rounded-control bg-sage text-primary/40 sm:size-28"
      >
        {listing.imageUrl ? (
          <img src={listing.imageUrl} alt="" className="size-full object-cover" />
        ) : (
          <Shirt className="size-9" strokeWidth={1.25} aria-hidden="true" />
        )}
      </Link>

      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="truncate text-base md:text-lg">
              <Link to={`/marketplace/${listing.id}`} className="hover:text-primary hover:underline">
                {listing.title}
              </Link>
            </h3>
            <p className="text-sm text-ink-soft">
              <span className="font-semibold text-primary">{formatPrice(listing.price)}</span> · Size {listing.size}
            </p>
          </div>
          <StatusBadge status={status} />
        </div>

        <ul className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-ink-faint">
          <li className="flex items-center gap-1.5">
            <Store className="size-3.5" aria-hidden="true" />
            {listing.sellerName}
          </li>
          <li className="flex items-center gap-1.5">
            <CalendarDays className="size-3.5" aria-hidden="true" />
            Sent {formatDate(createdAt)}
          </li>
        </ul>

        <p className="rounded-control bg-canvas p-3 text-sm text-ink-soft ring-1 ring-inset ring-line">
          <span className="font-medium text-ink">You: </span>
          {message}
        </p>

        {sellerNote && (
          <p className="flex gap-2 rounded-control bg-sage p-3 text-sm text-primary">
            <MessageSquareQuote className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <span>
              <span className="font-semibold">{listing.sellerName}: </span>
              {sellerNote}
            </span>
          </p>
        )}

        {status === 'accepted' && (
          <p className="text-sm text-ink-soft">
            The seller accepted your enquiry. Arrange the handover with them. There’s no payment on ReWearMY.
          </p>
        )}

        {error && (
          <p role="alert" className="text-sm text-danger">
            {error}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-2">
          <Button to={`/marketplace/${listing.id}`} variant="secondary" size="sm">
            View item
          </Button>

          {status === 'pending' &&
            (confirming ? (
              <>
                <span className="text-sm text-ink-soft">Cancel this enquiry?</span>
                <Button variant="danger" size="sm" onClick={handleCancel} loading={cancelling}>
                  Yes, cancel
                </Button>
                <Button variant="ghost" size="sm" onClick={() => setConfirming(false)} disabled={cancelling}>
                  Keep it
                </Button>
              </>
            ) : (
              <Button variant="ghost" size="sm" onClick={() => setConfirming(true)}>
                Cancel enquiry
              </Button>
            ))}
        </div>
      </div>
    </Card>
  )
}
