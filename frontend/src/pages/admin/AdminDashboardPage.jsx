import { useState } from 'react'
import { PageHeader } from '@/components/layout'
import { FulfilmentBar } from '@/components/ngo'
import { Button, Card, EmptyState, Input, StatusBadge } from '@/components/ui'
import { getAdminReport, getModerationRequests, setRequestSuspended } from '@/services/adminService'
import { useAsync } from '@/hooks/useAsync'

/** A count list: each status with how many records are in it. */
function CountList({ counts }) {
  return (
    <ul className="flex flex-col divide-y divide-line text-sm">
      {Object.entries(counts).map(([status, count]) => (
        <li key={status} className="flex items-center justify-between gap-3 py-2.5">
          <StatusBadge status={status} />
          <span className="font-semibold text-ink">{count}</span>
        </li>
      ))}
    </ul>
  )
}

/** One request in the moderation list, with its own suspend / restore control. */
function ModerationRow({ request, onChanged }) {
  const [reason, setReason] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const change = async (suspended) => {
    setBusy(true)
    setError('')
    try {
      await setRequestSuspended(request.id, { suspended, reason })
      setReason('')
      onChanged()
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <li className="flex flex-col gap-3 py-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="font-medium text-ink">{request.title}</p>
          <p className="text-sm text-ink-soft">{request.ngoName}</p>
        </div>
        <div className="flex items-center gap-2">
          {request.suspended && <StatusBadge status="suspended" />}
          <StatusBadge status={request.status} />
        </div>
      </div>
      {request.suspended ? (
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-sm text-ink-soft">Reason: {request.moderationNote}</p>
          <Button size="sm" variant="secondary" loading={busy} onClick={() => change(false)}>
            Restore
          </Button>
        </div>
      ) : (
        <div className="flex flex-wrap items-end gap-2">
          <div className="min-w-[14rem] flex-1">
            <Input label="Reason for suspending" value={reason} onChange={(event) => setReason(event.target.value)} />
          </div>
          <Button size="sm" variant="danger" loading={busy} disabled={!reason.trim()} onClick={() => change(true)}>
            Suspend
          </Button>
        </div>
      )}
      {error && (
        <p role="alert" className="text-sm text-danger">
          {error}
        </p>
      )}
    </li>
  )
}

/** Screen 18: platform totals and basic moderation of NGO requests. */
export default function AdminDashboardPage() {
  const report = useAsync(() => getAdminReport(), [])
  const requests = useAsync(() => getModerationRequests(), [])

  if (report.error) {
    return <EmptyState title="We couldn’t load the report" text={report.error.message} action={<Button onClick={report.reload}>Try again</Button>} />
  }
  if (report.loading || requests.loading) return <div className="h-64 animate-pulse rounded-card bg-sage" role="status" aria-label="Loading report" />

  const data = report.data
  const stats = [
    { label: 'Users', value: data.users },
    { label: 'NGOs awaiting review', value: data.ngosByStatus.pending },
    { label: 'Open requests', value: data.requestsByStatus.open },
    { label: 'Pieces accepted', value: data.piecesAccepted },
  ]
  const moderated = requests.data.filter((request) => ['open', 'paused'].includes(request.status) || request.suspended)

  return (
    <>
      <PageHeader title="Admin dashboard" description="Users, NGOs, requests and donations at a glance, and requests that need a look." actions={<Button to="/admin/verification" variant="outline">Verification queue</Button>} />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label} padding="sm">
            <p className="text-sm text-ink-soft">{stat.label}</p>
            <p className="mt-1 text-2xl font-semibold text-ink">{stat.value}</p>
          </Card>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card className="flex flex-col gap-3">
          <h2 className="text-lg">NGOs by status</h2>
          <CountList counts={data.ngosByStatus} />
        </Card>
        <Card className="flex flex-col gap-3">
          <h2 className="text-lg">Requests by status</h2>
          <CountList counts={data.requestsByStatus} />
        </Card>
        <Card className="flex flex-col gap-3">
          <h2 className="text-lg">Donations by status</h2>
          <CountList counts={data.donationsByStatus} />
        </Card>
      </div>

      <Card className="mt-6 flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg">Platform fulfilment</h2>
          <span className="text-sm font-semibold text-primary">{data.fulfilmentPct}%</span>
        </div>
        <FulfilmentBar accepted={data.piecesAccepted} reserved={0} needed={data.piecesNeeded} />
        <p className="text-sm text-ink-soft">
          {data.piecesRejected} piece{data.piecesRejected === 1 ? '' : 's'} rejected at receipt across all NGOs.
        </p>
      </Card>

      <Card as="section" className="mt-6 flex flex-col gap-2">
        <h2 className="text-lg">Moderation</h2>
        <p className="text-sm text-ink-soft">Suspend an open or paused request while you look into it. Suspended requests can’t be reopened by the NGO.</p>
        {moderated.length === 0 ? (
          <p className="py-6 text-center text-sm text-ink-soft">No requests to review.</p>
        ) : (
          <ul className="divide-y divide-line">
            {moderated.map((request) => (
              <ModerationRow key={request.id} request={request} onChanged={() => { report.reload(); requests.reload() }} />
            ))}
          </ul>
        )}
      </Card>
    </>
  )
}
