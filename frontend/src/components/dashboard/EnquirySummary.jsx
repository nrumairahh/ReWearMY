import { Link } from 'react-router-dom'
import { Card, StatusBadge } from '@/components/ui'
import { ENQUIRY_STATUSES } from '@/utils/enquiries'

/**
 * Four count tiles, one per enquiry status. Each links to the Enquiries page
 * already filtered to that status.
 *   <EnquirySummary counts={countByStatus(enquiries)} loading={loading} />
 */
export default function EnquirySummary({ counts, loading }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {ENQUIRY_STATUSES.map((status) => (
        <li key={status}>
          <Link
            to={`/enquiries?status=${status}`}
            className="block rounded-card focus-visible:outline-offset-4"
            aria-label={`${counts[status]} ${status} enquiries`}
          >
            <Card hoverable className="flex flex-col items-start gap-3">
              <StatusBadge status={status} />
              {loading ? (
                <span className="h-9 w-10 animate-pulse rounded bg-sage" aria-hidden="true" />
              ) : (
                <span className="text-3xl font-extrabold text-ink">{counts[status]}</span>
              )}
            </Card>
          </Link>
        </li>
      ))}
    </ul>
  )
}
