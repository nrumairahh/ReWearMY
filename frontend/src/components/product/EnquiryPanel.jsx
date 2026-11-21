import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { CircleCheck, Info, Send } from 'lucide-react'
import { Button, Card, StatusBadge, Textarea } from '@/components/ui'
import { createEnquiry } from '@/services/enquiryService'
import { formatDate } from '@/utils/format'

const DEFAULT_MESSAGE = 'Hi! Is this still available? I’d like to reserve it.'
const NO_PAYMENT_NOTE = 'Sending an enquiry reserves your interest only. There’s no payment on ReWearMY. You and the seller arrange the handover directly.'

/**
 * The "reserve" box on the product page. No cart, no payment.
 *
 *   <EnquiryPanel listing={listing} isAuthenticated={bool} existingEnquiry={enq|null} onSent={refresh} />
 *
 * States: unavailable item, signed out, already enquired, form, and sent.
 */
export default function EnquiryPanel({ listing, isAuthenticated, existingEnquiry, onSent }) {
  const location = useLocation()
  const [message, setMessage] = useState(DEFAULT_MESSAGE)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [sent, setSent] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (message.trim().length < 5) {
      setError('Please write a short message to the seller (at least 5 characters).')
      return
    }
    setError('')
    setSubmitting(true)
    try {
      await createEnquiry({ listingId: listing.id, message: message.trim() })
      setSent(true)
      onSent?.()
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  let body

  if (sent) {
    body = (
      <div className="flex flex-col gap-3" role="status">
        <p className="flex items-center gap-2 font-semibold text-primary">
          <CircleCheck className="size-5" aria-hidden="true" />
          Enquiry sent!
        </p>
        <p className="text-sm text-ink-soft">The seller will reply soon. You can follow the status in your enquiries.</p>
        <Button to="/enquiries" variant="secondary" fullWidth>
          View my enquiries
        </Button>
      </div>
    )
  } else if (listing.status !== 'available') {
    body = (
      <p className="flex gap-2 text-sm text-ink-soft">
        <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        This item is {listing.status === 'sold' ? 'sold' : 'currently reserved'} and can’t receive new enquiries. Browse the
        marketplace for similar pieces.
      </p>
    )
  } else if (!isAuthenticated) {
    body = (
      <div className="flex flex-col gap-3">
        <p className="text-sm text-ink-soft">Log in to send the seller an enquiry and reserve this item.</p>
        <Button to="/login" state={{ from: location }} fullWidth size="lg">
          Log in to send an enquiry
        </Button>
        <p className="text-center text-sm text-ink-soft">
          New here?{' '}
          <Link to="/register" state={{ from: location }} className="font-semibold text-primary hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    )
  } else if (existingEnquiry) {
    body = (
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge status={existingEnquiry.status} />
          <span className="text-sm text-ink-soft">Sent {formatDate(existingEnquiry.createdAt)}</span>
        </div>
        <p className="text-sm text-ink-soft">You already have an active enquiry for this item.</p>
        <Button to="/enquiries" variant="secondary" fullWidth>
          View my enquiries
        </Button>
      </div>
    )
  } else {
    body = (
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3">
        <Textarea
          label="Message to seller"
          rows={3}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          error={error}
          maxLength={500}
        />
        <Button type="submit" size="lg" fullWidth leftIcon={Send} loading={submitting}>
          Send enquiry / Reserve
        </Button>
        <p className="text-xs text-ink-faint">{NO_PAYMENT_NOTE}</p>
      </form>
    )
  }

  return (
    <Card className="flex flex-col gap-3" aria-label="Enquire about this item">
      {body}
    </Card>
  )
}
