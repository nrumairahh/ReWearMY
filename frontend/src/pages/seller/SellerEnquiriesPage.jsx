import { useState } from 'react'
import { MessageSquare } from 'lucide-react'
import { PageHeader } from '@/components/layout'
import { Button, Card, EmptyState, StatusBadge, Textarea } from '@/components/ui'
import { getSellerEnquiries, respondToEnquiry } from '@/services/clothingService'
import { useAsync } from '@/hooks/useAsync'
import { formatDate } from '@/utils/format'

/** One buyer enquiry with a note field and accept / decline while it is pending. */
function SellerEnquiryCard({ enquiry, onAnswered }) {
  const [note, setNote] = useState('')
  const [busy, setBusy] = useState('')
  const [error, setError] = useState('')

  const respond = async (status) => {
    setBusy(status)
    setError('')
    try {
      await respondToEnquiry(enquiry.id, { status, sellerNote: note })
      onAnswered()
    } catch (err) {
      setError(err.message)
      setBusy('')
    }
  }

  return (
    <Card as="article" className="flex flex-col gap-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="truncate text-base">{enquiry.listingTitle}</h3>
          <p className="text-sm text-ink-soft">
            From {enquiry.buyerName} · {formatDate(enquiry.createdAt)}
          </p>
        </div>
        <StatusBadge status={enquiry.status} />
      </div>

      <p className="rounded-control bg-canvas p-3 text-sm text-ink-soft ring-1 ring-inset ring-line">
        <span className="font-medium text-ink">{enquiry.buyerName}: </span>
        {enquiry.message}
      </p>

      {enquiry.sellerNote && (
        <p className="rounded-control bg-sage p-3 text-sm text-primary">
          <span className="font-semibold">You: </span>
          {enquiry.sellerNote}
        </p>
      )}

      {enquiry.status === 'pending' && (
        <>
          <Textarea label="Reply to the buyer (optional)" rows={2} value={note} onChange={(event) => setNote(event.target.value)} />
          <div className="flex flex-wrap gap-2">
            <Button loading={busy === 'accepted'} disabled={busy !== '' && busy !== 'accepted'} onClick={() => respond('accepted')}>
              Accept
            </Button>
            <Button variant="danger" loading={busy === 'declined'} disabled={busy !== '' && busy !== 'declined'} onClick={() => respond('declined')}>
              Decline
            </Button>
          </div>
        </>
      )}

      {error && (
        <p role="alert" className="text-sm text-danger">
          {error}
        </p>
      )}
    </Card>
  )
}

/** Seller side of enquiries: review buyer messages and accept or decline them. */
export default function SellerEnquiriesPage() {
  const enquiries = useAsync(() => getSellerEnquiries(), [])

  return (
    <>
      <PageHeader title="Buyer enquiries" description="Accept or decline buyers who want your items. Your replies show up in their enquiries." />

      {enquiries.error ? (
        <EmptyState title="We couldn’t load enquiries" text={enquiries.error.message} action={<Button onClick={enquiries.reload}>Try again</Button>} />
      ) : enquiries.loading ? (
        <div className="h-40 animate-pulse rounded-card bg-sage" role="status" aria-label="Loading enquiries" />
      ) : enquiries.data.length === 0 ? (
        <EmptyState icon={MessageSquare} title="No enquiries yet" text="When a buyer enquires about one of your listings, it appears here." />
      ) : (
        <ul className="flex flex-col gap-4">
          {enquiries.data.map((enquiry) => (
            <li key={enquiry.id}>
              <SellerEnquiryCard enquiry={enquiry} onAnswered={enquiries.reload} />
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
