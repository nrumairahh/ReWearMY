import { Link } from 'react-router-dom'
import { ChevronRight, Shirt } from 'lucide-react'
import { Card, StatusBadge } from '@/components/ui'
import { formatDate, formatPrice } from '@/utils/format'

/**
 * Compact list of the latest enquiries (the Dashboard shows 3).
 *   <RecentEnquiries enquiries={enquiries.slice(0, 3)} />
 * Each row links to the item.
 */
export default function RecentEnquiries({ enquiries }) {
  return (
    <Card padding="none">
      <ul className="divide-y divide-line">
        {enquiries.map((enquiry) => (
          <li key={enquiry.id}>
            <Link
              to={`/marketplace/${enquiry.listing.id}`}
              className="flex items-center gap-3 p-4 transition-colors hover:bg-sage/40 sm:gap-4 sm:px-5"
            >
              <span className="grid size-12 shrink-0 place-items-center overflow-hidden rounded-control bg-sage text-primary/40">
                {enquiry.listing.imageUrl ? (
                  <img src={enquiry.listing.imageUrl} alt="" className="size-full object-cover" />
                ) : (
                  <Shirt className="size-6" strokeWidth={1.25} aria-hidden="true" />
                )}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-semibold text-ink">{enquiry.listing.title}</span>
                <span className="block text-xs text-ink-faint">
                  {formatPrice(enquiry.listing.price)} · Sent {formatDate(enquiry.createdAt)}
                </span>
              </span>
              <StatusBadge status={enquiry.status} />
              <ChevronRight className="size-4 shrink-0 text-ink-faint" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </Card>
  )
}
