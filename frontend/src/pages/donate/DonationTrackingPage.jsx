import { useState } from 'react'
import { HandHeart } from 'lucide-react'
import { PageHeader } from '@/components/layout'
import { Button, Card, EmptyState, StatusBadge } from '@/components/ui'
import { getMyDonations, updateDonationStatus } from '@/services/clothingService'
import { useAsync } from '@/hooks/useAsync'

/** The donor's reservations and where each one is: reserved, delivered, received. */
export default function DonationTrackingPage() {
  const donations = useAsync(() => getMyDonations(), [])
  const [busy, setBusy] = useState('')
  const [error, setError] = useState('')

  const move = async (donation, status) => {
    setBusy(donation.id)
    setError('')
    try {
      await updateDonationStatus(donation.itemId, donation.id, status)
      donations.reload()
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy('')
    }
  }

  // The next step a donor can take for each status.
  const nextSteps = {
    reserved: [
      { status: 'delivered', label: 'Mark delivered' },
      { status: 'cancelled', label: 'Cancel', variant: 'ghost' },
    ],
    delivered: [{ status: 'received', label: 'Mark received' }],
  }

  return (
    <>
      <PageHeader title="My donations" description="Follow each reservation from reserved to received." actions={<Button to="/sell/capture" variant="outline">Add an item</Button>} />

      {error && (
        <p role="alert" className="mb-4 text-sm text-danger">
          {error}
        </p>
      )}

      {donations.error ? (
        <EmptyState title="We couldn’t load your donations" text={donations.error.message} action={<Button onClick={donations.reload}>Try again</Button>} />
      ) : donations.loading ? (
        <div className="h-40 animate-pulse rounded-card bg-sage" role="status" aria-label="Loading donations" />
      ) : donations.data.length === 0 ? (
        <EmptyState icon={HandHeart} title="No donations yet" text="When you reserve items for an NGO, you’ll track them here." action={<Button to="/sell/listings" variant="outline">Go to my items</Button>} />
      ) : (
        <ul className="flex flex-col gap-4">
          {donations.data.map((donation) => (
            <li key={donation.id}>
              <Card as="article" className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <h3 className="truncate text-base">{donation.itemTitle}</h3>
                  <p className="text-sm text-ink-soft">
                    {donation.quantity} piece{donation.quantity === 1 ? '' : 's'} for {donation.ngoName}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <StatusBadge status={donation.status} />
                  {(nextSteps[donation.status] ?? []).map((step) => (
                    <Button
                      key={step.status}
                      size="sm"
                      variant={step.variant ?? 'secondary'}
                      loading={busy === donation.id && step.status !== 'cancelled'}
                      onClick={() => move(donation, step.status)}
                    >
                      {step.label}
                    </Button>
                  ))}
                </div>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
