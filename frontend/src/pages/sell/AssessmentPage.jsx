import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Loader2, TriangleAlert } from 'lucide-react'
import { PageHeader } from '@/components/layout'
import { Button, Card, EmptyState, StatusBadge } from '@/components/ui'
import { ConditionBadge } from '@/components/product'
import { CONDITION_CONFIG } from '@/config/condition'
import { canPublishResale, getAssessment, getItem } from '@/services/clothingService'
import { useAsync } from '@/hooks/useAsync'

const POLL_MS = 1500

const DEFECT_LABELS = { holes: 'Holes', spots: 'Spots / stains' }

/**
 * Step 2: the assessment from the backend. Polls until the AI service finishes.
 * Nothing on this page is a demo value: every number and grade comes from the response.
 */
export default function AssessmentPage() {
  const { id } = useParams()
  const item = useAsync(() => getItem(id), [id])
  const [assessment, setAssessment] = useState(null)
  const [pollError, setPollError] = useState('')

  useEffect(() => {
    let timer
    let cancelled = false
    const poll = async () => {
      try {
        const next = await getAssessment(id)
        if (cancelled) return
        setAssessment(next)
        if (next.status === 'pending' || next.status === 'none') timer = setTimeout(poll, POLL_MS)
      } catch (err) {
        if (!cancelled) setPollError(err.message)
      }
    }
    poll()
    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [id])

  if (item.error || pollError) {
    return (
      <EmptyState
        icon={TriangleAlert}
        title="We couldn’t load this assessment"
        text={item.error?.message ?? pollError}
        action={<Button to="/sell/capture" variant="outline">Back to capture</Button>}
      />
    )
  }

  if (item.loading || !assessment) {
    return <div className="h-64 animate-pulse rounded-card bg-sage" role="status" aria-label="Loading assessment" />
  }

  const pending = assessment.status === 'pending' || assessment.status === 'none'
  const inReview = assessment.reviewStatus === 'manual_review'
  const resellable = canPublishResale(item.data)
  const total = assessment.defects ? Object.values(assessment.defects).reduce((sum, count) => sum + count, 0) : 0

  return (
    <>
      <PageHeader title="Condition check" description={`${item.data.title} · ${item.data.size} · ${item.data.quantity} piece${item.data.quantity === 1 ? '' : 's'}`} />

      <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        <Card className="grid grid-cols-3 gap-2 self-start">
          {['front', 'back', 'closeup'].map((view) =>
            item.data.photos[view] ? (
              <img
                key={view}
                src={item.data.photos[view]}
                alt={`${view === 'closeup' ? 'Close-up' : view} view of ${item.data.title}`}
                className="aspect-[3/4] w-full rounded-control object-cover"
              />
            ) : null,
          )}
        </Card>

        <Card className="flex flex-col gap-5">
          {pending ? (
            <div className="flex flex-col items-center gap-3 py-10 text-center" role="status">
              <Loader2 className="size-8 animate-spin text-primary" aria-hidden="true" />
              <p className="font-semibold text-primary">Checking the condition…</p>
              <p className="text-sm text-ink-soft">This usually takes a few seconds. The result appears here automatically.</p>
            </div>
          ) : (
            <>
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-sm text-ink-soft">Proposed grade</span>
                <ConditionBadge condition={assessment.proposedGrade} />
                {inReview ? <StatusBadge status="manual_review" /> : null}
              </div>

              <dl className="grid grid-cols-2 gap-4 text-sm">
                {Object.entries(DEFECT_LABELS).map(([key, label]) => (
                  <div key={key} className="rounded-control bg-canvas p-3 ring-1 ring-inset ring-line">
                    <dt className="text-ink-soft">{label}</dt>
                    <dd className="text-lg font-semibold text-ink">{assessment.defects?.[key] ?? 0}</dd>
                  </div>
                ))}
                <div className="rounded-control bg-canvas p-3 ring-1 ring-inset ring-line">
                  <dt className="text-ink-soft">Total defects</dt>
                  <dd className="text-lg font-semibold text-ink">{total}</dd>
                </div>
                <div className="rounded-control bg-canvas p-3 ring-1 ring-inset ring-line">
                  <dt className="text-ink-soft">Confidence</dt>
                  <dd className="text-lg font-semibold text-ink">{Math.round(assessment.confidence * 100)}%</dd>
                </div>
              </dl>

              <p className="text-sm text-ink-soft">
                Your view: {CONDITION_CONFIG[item.data.declaredCondition]?.label ?? 'not given'}.{' '}
                {inReview
                  ? 'The AI isn’t confident enough, so a reviewer will confirm the grade before any resale. You can still donate the item.'
                  : resellable
                    ? 'This item can be sold on ReSell or donated with ReGive.'
                    : 'This grade is not resellable. You can donate it with ReGive or get repair and recycling guidance.'}
              </p>

              <Button to={`/sell/items/${id}/path`} size="lg" fullWidth>
                Choose what happens next
              </Button>
            </>
          )}
        </Card>
      </div>
    </>
  )
}
