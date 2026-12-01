import { useState } from 'react'
import { Plus } from 'lucide-react'
import { PageHeader } from '@/components/layout'
import { FulfilmentBar } from '@/components/ngo'
import { Button, Card, EmptyState, StatusBadge } from '@/components/ui'
import { CONDITION_CONFIG } from '@/config/condition'
import { PRIORITY_CONFIG } from '@/config/ngo'
import { getMyRequests, setRequestStatus } from '@/services/ngoService'
import { useAsync } from '@/hooks/useAsync'
import { formatDate } from '@/utils/format'

// What the NGO can do next from each status. Closing is always final.
const NEXT_STEPS = {
  draft: [],
  open: [
    { status: 'paused', label: 'Pause', variant: 'secondary' },
    { status: 'closed', label: 'Close', variant: 'danger' },
  ],
  paused: [
    { status: 'open', label: 'Resume', variant: 'primary' },
    { status: 'closed', label: 'Close', variant: 'danger' },
  ],
  closed: [],
}

const describeLine = (line) => `${line.quantity} × ${line.clothingType} (${line.size}, ${CONDITION_CONFIG[line.condition]?.label ?? line.condition})`

/** Screen 14: every request this NGO has, with its progress and the controls to edit, pause or close it. */
export default function ManageRequestsPage() {
  const requests = useAsync(() => getMyRequests(), [])
  const [busy, setBusy] = useState('')
  const [error, setError] = useState('')

  const change = async (request, status) => {
    if (status === 'closed' && !window.confirm('Close this request? It can’t be reopened.')) return
    setBusy(request.id)
    setError('')
    try {
      await setRequestStatus(request.id, status)
      requests.reload()
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy('')
    }
  }

  return (
    <>
      <PageHeader
        title="My requests"
        description="Edit, pause or close each request, and see how much is still needed."
        actions={
          <Button to="/ngo/requests/new" leftIcon={Plus}>
            New request
          </Button>
        }
      />

      {error && (
        <p role="alert" className="mb-4 text-sm text-danger">
          {error}
        </p>
      )}

      {requests.error ? (
        <EmptyState title="We couldn’t load your requests" text={requests.error.message} action={<Button onClick={requests.reload}>Try again</Button>} />
      ) : requests.loading ? (
        <div className="h-40 animate-pulse rounded-card bg-sage" role="status" aria-label="Loading requests" />
      ) : requests.data.length === 0 ? (
        <EmptyState title="No requests yet" text="Create a request to tell donors what your organisation needs." action={<Button to="/ngo/requests/new">New request</Button>} />
      ) : (
        <ul className="flex flex-col gap-4">
          {requests.data.map((request) => (
            <li key={request.id}>
              <Card as="article" className="flex flex-col gap-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h2 className="text-lg">{request.title}</h2>
                    <p className="text-sm text-ink-soft">
                      {PRIORITY_CONFIG[request.priority]?.label} priority · Deadline {formatDate(request.deadline)}
                    </p>
                  </div>
                  <StatusBadge status={request.status} />
                </div>

                {request.suspended && (
                  <p role="alert" className="rounded-control bg-danger-soft p-3 text-sm text-danger">
                    The admin team has suspended this request{request.moderationNote ? `: ${request.moderationNote}` : '.'}
                  </p>
                )}

                <FulfilmentBar accepted={request.quantityAccepted} reserved={request.quantityReserved} needed={request.quantityNeeded} />
                <p className="text-sm text-ink-soft">
                  {request.quantityRemaining} piece{request.quantityRemaining === 1 ? '' : 's'} still needed
                  {request.quantityRejected > 0 && ` · ${request.quantityRejected} rejected at receipt`}
                </p>
                <ul className="flex flex-wrap gap-2 text-xs text-ink-soft">
                  {request.lines.map((line) => (
                    <li key={line.id} className="rounded-full bg-canvas px-3 py-1 ring-1 ring-inset ring-line">
                      {describeLine(line)}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 border-t border-line pt-4">
                  {request.status !== 'closed' && (
                    <Button to={`/ngo/requests/${request.id}/edit`} variant="outline" size="sm">
                      {request.status === 'draft' ? 'Edit and publish' : 'Edit'}
                    </Button>
                  )}
                  {(NEXT_STEPS[request.status] ?? []).map((step) => (
                    <Button
                      key={step.status}
                      size="sm"
                      variant={step.variant}
                      loading={busy === request.id && step.status !== 'closed'}
                      disabled={request.suspended && step.status === 'open'}
                      onClick={() => change(request, step.status)}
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
