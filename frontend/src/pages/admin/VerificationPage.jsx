import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { PageHeader } from '@/components/layout'
import { Button, Card, EmptyState, Select, StatusBadge, Textarea } from '@/components/ui'
import { decideVerification, getNgoForReview, getNgoQueue } from '@/services/adminService'
import { useAsync } from '@/hooks/useAsync'
import { formatDate } from '@/utils/format'

const FILTERS = [
  { value: 'pending', label: 'Pending review' },
  { value: 'unverified', label: 'Not verified yet' },
  { value: 'verified', label: 'Verified' },
  { value: 'rejected', label: 'Rejected' },
  { value: 'all', label: 'All' },
]

/** Screen 17: admins review each NGO's details and verify or reject it. The selected NGO is kept in the URL (?ngo=). */
export default function VerificationPage() {
  const [params, setParams] = useSearchParams()
  const filter = params.get('status') ?? 'pending'
  const selectedId = params.get('ngo')
  const queue = useAsync(() => getNgoQueue({ status: filter === 'all' ? undefined : filter }), [filter])
  const detail = useAsync(() => (selectedId ? getNgoForReview(selectedId) : Promise.resolve(null)), [selectedId])
  const [note, setNote] = useState('')
  const [deciding, setDeciding] = useState('')
  const [error, setError] = useState('')

  const select = (ngoId) => {
    setNote('')
    setError('')
    setParams({ status: filter, ngo: ngoId })
  }

  const decide = async (decision) => {
    setDeciding(decision)
    setError('')
    try {
      await decideVerification(selectedId, { decision, note })
      setNote('')
      detail.reload()
      queue.reload()
    } catch (err) {
      setError(err.message)
    } finally {
      setDeciding('')
    }
  }

  return (
    <>
      <PageHeader title="NGO verification" description="Check each organisation’s details. Only verified NGOs can publish requests." />

      <div className="grid gap-6 lg:grid-cols-[1fr_1.5fr]">
        <Card className="flex flex-col gap-4 self-start">
          <Select label="Show" value={filter} onChange={(event) => setParams({ status: event.target.value })}>
            {FILTERS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>

          {queue.error ? (
            <EmptyState title="We couldn’t load the queue" text={queue.error.message} action={<Button onClick={queue.reload}>Try again</Button>} />
          ) : queue.loading ? (
            <div className="h-32 animate-pulse rounded-control bg-sage" role="status" aria-label="Loading organisations" />
          ) : queue.data.length === 0 ? (
            <p className="py-6 text-center text-sm text-ink-soft">No organisations here.</p>
          ) : (
            <ul className="flex flex-col gap-2">
              {queue.data.map((ngo) => (
                <li key={ngo.id}>
                  <button
                    type="button"
                    aria-current={ngo.id === selectedId ? 'true' : undefined}
                    onClick={() => select(ngo.id)}
                    className="flex w-full items-center justify-between gap-3 rounded-control px-4 py-3 text-left transition-colors hover:bg-sage/60 aria-[current=true]:bg-sage"
                  >
                    <span className="min-w-0">
                      <span className="block truncate font-medium text-ink">{ngo.name}</span>
                      <span className="block text-xs text-ink-soft">{ngo.location || 'No location'}</span>
                    </span>
                    <StatusBadge status={ngo.verificationStatus} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card className="flex flex-col gap-5">
          {!selectedId ? (
            <EmptyState title="Choose an organisation" text="Pick one from the list to review its details." />
          ) : detail.error ? (
            <EmptyState title="We couldn’t load this organisation" text={detail.error.message} />
          ) : detail.loading ? (
            <div className="h-64 animate-pulse rounded-card bg-sage" role="status" aria-label="Loading organisation" />
          ) : (
            <>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <h2 className="text-xl">{detail.data.name}</h2>
                  <p className="text-sm text-ink-soft">{detail.data.location || 'No location given'}</p>
                </div>
                <StatusBadge status={detail.data.verificationStatus} />
              </div>

              <dl className="grid gap-4 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-ink-soft">Registration number</dt>
                  <dd className="font-medium text-ink">{detail.data.registrationNo || '—'}</dd>
                </div>
                <div>
                  <dt className="text-ink-soft">Submitted</dt>
                  <dd className="font-medium text-ink">{formatDate(detail.data.submittedAt)}</dd>
                </div>
                <div>
                  <dt className="text-ink-soft">Contact</dt>
                  <dd className="font-medium text-ink">{detail.data.contactName || '—'}</dd>
                </div>
                <div>
                  <dt className="text-ink-soft">Email</dt>
                  <dd className="font-medium text-ink">{detail.data.contactEmail || '—'}</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-ink-soft">About</dt>
                  <dd className="text-ink">{detail.data.description || '—'}</dd>
                </div>
              </dl>

              <div className="flex flex-col gap-2">
                <h3 className="text-base">Requests ({detail.data.requests.length})</h3>
                {detail.data.requests.length === 0 ? (
                  <p className="text-sm text-ink-soft">No requests yet.</p>
                ) : (
                  <ul className="flex flex-col divide-y divide-line text-sm">
                    {detail.data.requests.map((request) => (
                      <li key={request.id} className="flex items-center justify-between gap-3 py-2">
                        <span className="text-ink">{request.title}</span>
                        <StatusBadge status={request.status} />
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="flex flex-col gap-3 border-t border-line pt-5">
                <Textarea
                  label="Note to the organisation"
                  rows={2}
                  value={note}
                  onChange={(event) => setNote(event.target.value)}
                  hint="Required when rejecting. Shown to the NGO."
                />
                {error && (
                  <p role="alert" className="text-sm text-danger">
                    {error}
                  </p>
                )}
                <div className="flex flex-wrap gap-2">
                  <Button loading={deciding === 'verified'} disabled={detail.data.verificationStatus === 'verified'} onClick={() => decide('verified')}>
                    Verify organisation
                  </Button>
                  <Button variant="danger" loading={deciding === 'rejected'} onClick={() => decide('rejected')}>
                    Reject
                  </Button>
                </div>
              </div>
            </>
          )}
        </Card>
      </div>
    </>
  )
}
