import { ClipboardList, HandHeart, Inbox, PlusCircle } from 'lucide-react'
import { PageHeader } from '@/components/layout'
import { FulfilmentBar, VerificationNotice } from '@/components/ngo'
import { Button, Card, EmptyState, StatusBadge } from '@/components/ui'
import { getMyNgo, getNgoDashboard } from '@/services/ngoService'
import { useAsync } from '@/hooks/useAsync'

/** Screen 12: requests, donations received and how far the NGO has got. */
export default function NgoDashboardPage() {
  const dashboard = useAsync(() => getNgoDashboard(), [])
  const profile = useAsync(() => getMyNgo(), [])

  if (dashboard.error) {
    return <EmptyState title="We couldn’t load your dashboard" text={dashboard.error.message} action={<Button onClick={dashboard.reload}>Try again</Button>} />
  }
  if (dashboard.loading || profile.loading) {
    return <div className="h-64 animate-pulse rounded-card bg-sage" role="status" aria-label="Loading dashboard" />
  }

  const data = dashboard.data
  const stats = [
    { label: 'Open requests', value: data.openRequests },
    { label: 'Pieces needed', value: data.piecesNeeded },
    { label: 'Reserved, not yet received', value: data.pendingReceipts },
    { label: 'Pieces accepted', value: data.piecesAccepted },
  ]

  return (
    <>
      <PageHeader
        title={profile.data?.name ?? 'NGO dashboard'}
        description="Your requests, the donations on their way, and what you’ve accepted so far."
        actions={
          <>
            <Button to="/ngo/donations" variant="outline" leftIcon={Inbox}>
              Incoming donations
            </Button>
            <Button to="/ngo/requests/new" leftIcon={PlusCircle}>
              New request
            </Button>
          </>
        }
      />

      <div className="mb-6">
        <VerificationNotice status={profile.data?.verificationStatus} note={profile.data?.verificationNote} />
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label} padding="sm">
            <p className="text-sm text-ink-soft">{stat.label}</p>
            <p className="mt-1 text-2xl font-semibold text-ink">{stat.value}</p>
          </Card>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <Card className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg">Fulfilment</h2>
            <span className="text-sm font-semibold text-primary">{data.fulfilmentPct}%</span>
          </div>
          <FulfilmentBar accepted={data.piecesAccepted} reserved={data.piecesReserved} needed={data.piecesNeeded} />
          <p className="text-sm text-ink-soft">
            {data.piecesRejected} piece{data.piecesRejected === 1 ? '' : 's'} rejected at receipt. Those go back to what you still need.
          </p>
          <Button to="/ngo/requests" variant="outline" leftIcon={ClipboardList} className="self-start">
            Manage requests
          </Button>
        </Card>

        <Card className="flex flex-col gap-4">
          <h2 className="text-lg">Latest reservations</h2>
          {data.recentDonations.length === 0 ? (
            <EmptyState icon={HandHeart} title="No reservations yet" text="Donors who reserve pieces for your requests will show up here." className="py-8" />
          ) : (
            <ul className="flex flex-col divide-y divide-line">
              {data.recentDonations.map((donation) => (
                <li key={donation.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-ink">{donation.itemTitle}</p>
                    <p className="text-xs text-ink-soft">
                      {donation.quantity} piece{donation.quantity === 1 ? '' : 's'}
                    </p>
                  </div>
                  <StatusBadge status={donation.status} />
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </>
  )
}
