import { Hourglass, ScanSearch, Sparkles } from 'lucide-react'
import { Badge, Card } from '@/components/ui'
import { CONDITION_CONFIG } from '@/config/condition'
import { formatDate } from '@/utils/format'
import ConditionBadge from './ConditionBadge'

/**
 * AI-assisted clothing condition report. It ONLY renders what the backend sends;
 * it never invents results.
 *
 *   <AiConditionReport report={listing.aiReport} />
 *
 * Expected `report` (to confirm with the AI/backend teammates), or null when never analysed:
 * {
 *   status: 'pending' | 'completed' | 'failed',
 *   proposedGrade: 'like_new' | 'good' | 'fair',   // keys of src/config/condition.js
 *   defects: { holes: number, spots: number },      // counts from the CNN model
 *   annotatedImageUrl: string | null,               // photo with detected defects drawn on it
 *   generatedAt: ISO date string
 * }
 */
function Shell({ children }) {
  return (
    <Card className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-lg md:text-xl">
          <ScanSearch className="size-5 text-primary" aria-hidden="true" />
          AI condition report
        </h2>
        <Badge icon={Sparkles}>AI-assisted</Badge>
      </div>
      {children}
    </Card>
  )
}

function DefectCount({ label, value }) {
  return (
    <div className="rounded-control bg-canvas p-4 text-center ring-1 ring-inset ring-line">
      <p className="text-3xl font-extrabold text-primary">{value}</p>
      <p className="text-sm text-ink-soft">{label}</p>
    </div>
  )
}

export default function AiConditionReport({ report }) {
  if (!report || report.status === 'failed') {
    return (
      <Shell>
        <p className="text-sm text-ink-soft">
          {report?.status === 'failed'
            ? 'The automatic analysis could not be completed for this item.'
            : 'This item has not been analysed by our AI yet.'}{' '}
          Ask the seller for more photos or details before you decide.
        </p>
      </Shell>
    )
  }

  if (report.status === 'pending') {
    return (
      <Shell>
        <p className="flex items-center gap-2 text-sm text-ink-soft" role="status">
          <Hourglass className="size-4 shrink-0" aria-hidden="true" />
          Analysis in progress. Check back soon.
        </p>
      </Shell>
    )
  }

  const gradeLabel = CONDITION_CONFIG[report.proposedGrade]?.label ?? report.proposedGrade

  return (
    <Shell>
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-sm text-ink-soft">Proposed condition grade</span>
        {report.proposedGrade && CONDITION_CONFIG[report.proposedGrade] ? (
          <ConditionBadge condition={report.proposedGrade} className="px-3 py-1.5 text-sm" />
        ) : (
          <Badge tone="neutral">{gradeLabel ?? 'Not graded'}</Badge>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <DefectCount label="Holes detected" value={report.defects?.holes ?? 0} />
        <DefectCount label="Spots detected" value={report.defects?.spots ?? 0} />
      </div>

      {report.annotatedImageUrl && (
        <img
          src={report.annotatedImageUrl}
          alt="Photo with detected defects marked"
          className="w-full rounded-control border border-line object-cover"
        />
      )}

      <p className="text-xs text-ink-faint">
        The model only checks for visible holes and spots, and the grade is a proposal, not a guarantee.
        {report.generatedAt ? ` Generated ${formatDate(report.generatedAt)}.` : ''} Please confirm the condition with the seller.
      </p>
    </Shell>
  )
}
