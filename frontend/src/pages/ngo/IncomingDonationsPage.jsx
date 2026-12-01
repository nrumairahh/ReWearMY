import { Inbox } from 'lucide-react'
import { PageHeader } from '@/components/layout'
import { Button, Card, EmptyState, StatusBadge } from '@/components/ui'
import { CONDITION_CONFIG } from '@/config/condition'
import { getIncomingBatches } from '@/services/ngoService'
import { useAsync } from '@/hooks/useAsync'

/** Screen 15: reservations from donors, grouped by request into batches. Each one can be recorded as received. */
export default function IncomingDonationsPage() {
  const batches = useAsync(() => getIncomingBatches(), [])

  return (
    <>
      <PageHeader title="Incoming donations" description="Reservations for your requests, grouped by request. Record each delivery once the pieces arrive." />

      {batches.error ? (
        <EmptyState title="We couldn’t load incoming donations" text={batches.error.message} action={<Button onClick={batches.reload}>Try again</Button>} />
      ) : batches.loading ? (
        <div className="h-40 animate-pulse rounded-card bg-sage" role="status" aria-label="Loading donations" />
      ) : batches.data.length === 0 ? (
        <EmptyState icon={Inbox} title="No reservations yet" text="When a donor reserves pieces for one of your open requests, they appear here." />
      ) : (
        <div className="flex flex-col gap-6">
          {batches.data.map((batch) => {
            const pieces = batch.reservations.reduce((total, reservation) => total + reservation.quantity, 0)
            return (
              <Card as="section" key={batch.requestId} padding="none" className="overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-canvas px-5 py-4">
                  <div>
                    <h2 className="text-lg">{batch.requestTitle}</h2>
                    <p className="text-sm text-ink-soft">
                      {batch.reservations.length} reservation{batch.reservations.length === 1 ? '' : 's'} · {pieces} piece{pieces === 1 ? '' : 's'}
                    </p>
                  </div>
                  <StatusBadge status={batch.requestStatus} />
                </div>

                <ul className="divide-y divide-line">
                  {batch.reservations.map((reservation) => {
                    const canRecord = ['delivered', 'received'].includes(reservation.status)
                    return (
                      <li key={reservation.id} className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="min-w-0">
                          <p className="truncate font-medium text-ink">{reservation.itemTitle}</p>
                          <p className="text-sm text-ink-soft">
                            {reservation.category} · {reservation.size} · {CONDITION_CONFIG[reservation.declaredCondition]?.label ?? 'Condition not given'} ·{' '}
                            {reservation.quantity} piece{reservation.quantity === 1 ? '' : 's'}
                          </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          <StatusBadge status={reservation.status} />
                          {canRecord ? (
                            <Button to={`/ngo/donations/${reservation.id}/receipt`} size="sm">
                              Record receipt
                            </Button>
                          ) : reservation.status === 'reserved' ? (
                            <span className="text-sm text-ink-soft">Waiting for the donor to send it</span>
                          ) : null}
                        </div>
                      </li>
                    )
                  })}
                </ul>
              </Card>
            )
          })}
        </div>
      )}
    </>
  )
}
