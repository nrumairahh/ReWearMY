import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { CircleCheck } from 'lucide-react'
import { PageHeader } from '@/components/layout'
import { Button, Card, EmptyState, Input, StatusBadge, Textarea } from '@/components/ui'
import { CONDITION_CONFIG } from '@/config/condition'
import { confirmReceipt, getDonation } from '@/services/ngoService'
import { useAsync } from '@/hooks/useAsync'
import { formatDate } from '@/utils/format'

const RECORDED = ['accepted', 'partially_accepted', 'rejected']

/**
 * Screen 16: record what arrived. Accepted and rejected pieces are kept separate and must add up to the reserved quantity.
 */
export default function ReceiptPage() {
  const { donationId } = useParams()
  const navigate = useNavigate()
  const donation = useAsync(() => getDonation(donationId), [donationId])
  const [form, setForm] = useState(null)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (donation.error) {
    return <EmptyState title="We couldn’t load this reservation" text={donation.error.message} action={<Button to="/ngo/donations" variant="outline">Incoming donations</Button>} />
  }
  if (donation.loading) return <div className="h-64 animate-pulse rounded-card bg-sage" role="status" aria-label="Loading reservation" />

  const data = donation.data
  const recorded = RECORDED.includes(data.status)
  const values = form ?? { acceptedQty: String(data.quantity), rejectedQty: '0', note: '' }
  const accepted = Number(values.acceptedQty)
  const rejected = Number(values.rejectedQty)
  const sumOk = Number.isInteger(accepted) && Number.isInteger(rejected) && accepted >= 0 && rejected >= 0 && accepted + rejected === data.quantity

  const update = (field) => (event) => setForm({ ...values, [field]: event.target.value })

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    if (!sumOk) {
      setError(`Accepted and rejected must add up to ${data.quantity}.`)
      return
    }
    setSubmitting(true)
    try {
      await confirmReceipt(donationId, { acceptedQty: accepted, rejectedQty: rejected, note: values.note })
      navigate('/ngo/donations')
    } catch (err) {
      setError(err.message)
      setSubmitting(false)
    }
  }

  return (
    <>
      <PageHeader title="Record receipt" description="Confirm how many pieces you kept and how many you turned away." actions={<StatusBadge status={data.status} />} />

      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <Card className="flex flex-col gap-3 self-start">
          <h2 className="text-lg">{data.itemTitle}</h2>
          <p className="text-sm text-ink-soft">
            {data.category} · {data.size} · {CONDITION_CONFIG[data.declaredCondition]?.label ?? 'Condition not given'}
          </p>
          <p className="text-sm text-ink-soft">
            Reserved: <span className="font-semibold text-ink">{data.quantity} piece{data.quantity === 1 ? '' : 's'}</span>
          </p>
          {data.status === 'reserved' && (
            <p role="status" className="rounded-control bg-warning-soft p-3 text-sm text-warning">
              The donor hasn’t marked these pieces as sent yet. You can record the receipt once they do.
            </p>
          )}
        </Card>

        {recorded ? (
          <Card as="section" className="flex flex-col gap-4">
            <h2 className="flex items-center gap-2 text-lg">
              <CircleCheck className="size-5 text-primary" aria-hidden="true" />
              Receipt recorded
            </h2>
            <dl className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-ink-soft">Accepted</dt>
                <dd className="text-lg font-semibold text-ink">{data.receipt?.acceptedQty ?? 0}</dd>
              </div>
              <div>
                <dt className="text-ink-soft">Rejected</dt>
                <dd className="text-lg font-semibold text-ink">{data.receipt?.rejectedQty ?? 0}</dd>
              </div>
              <div className="col-span-2">
                <dt className="text-ink-soft">Recorded</dt>
                <dd className="text-ink">{formatDate(data.receipt?.recordedAt)}</dd>
              </div>
              {data.receipt?.note && (
                <div className="col-span-2">
                  <dt className="text-ink-soft">Note</dt>
                  <dd className="text-ink">{data.receipt.note}</dd>
                </div>
              )}
            </dl>
            <Button to="/ngo/donations" variant="outline" className="self-start">
              Back to incoming donations
            </Button>
          </Card>
        ) : (
          <Card as="form" onSubmit={submit} noValidate className="flex flex-col gap-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="Accepted" type="number" min="0" required value={values.acceptedQty} onChange={update('acceptedQty')} />
              <Input label="Rejected" type="number" min="0" required value={values.rejectedQty} onChange={update('rejectedQty')} />
            </div>
            <p className={sumOk ? 'text-sm text-ink-soft' : 'text-sm text-danger'} aria-live="polite">
              {accepted + rejected} of {data.quantity} counted
            </p>
            <Textarea label="Note (optional)" rows={3} value={values.note} onChange={update('note')} placeholder="e.g. two pieces had stains and were turned away" />
            {error && (
              <p role="alert" className="text-sm text-danger">
                {error}
              </p>
            )}
            <Button type="submit" size="lg" fullWidth loading={submitting} disabled={data.status === 'reserved'}>
              Confirm receipt
            </Button>
          </Card>
        )}
      </div>
    </>
  )
}
