import { useSearchParams } from 'react-router-dom'
import { ClipboardList, TriangleAlert } from 'lucide-react'
import { EnquiryCard } from '@/components/enquiry'
import { PageHeader } from '@/components/layout'
import { Button, EmptyState } from '@/components/ui'
import { STATUS_CONFIG } from '@/config/status'
import { useEnquiries } from '@/hooks/useEnquiries'
import { cancelEnquiry } from '@/services/enquiryService'
import { cn } from '@/utils/cn'
import { ENQUIRY_STATUSES, countByStatus } from '@/utils/enquiries'

/**
 * Buyer enquiries / reservations. Lives inside AccountLayout (login required).
 * The selected tab is stored in the URL (/enquiries?status=pending) so it can be linked
 * to, for example from the Dashboard summary.
 */
export default function EnquiriesPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { enquiries, loading, error, refresh } = useEnquiries(true)

  const requested = searchParams.get('status')
  const active = ENQUIRY_STATUSES.includes(requested) ? requested : 'all'
  const counts = countByStatus(enquiries)
  const visible = active === 'all' ? enquiries : enquiries.filter((item) => item.status === active)

  const selectTab = (tab) => setSearchParams(tab === 'all' ? {} : { status: tab })

  const handleCancel = async (id) => {
    await cancelEnquiry(id)
    refresh()
  }

  const tabs = [
    { key: 'all', label: 'All', count: enquiries.length },
    ...ENQUIRY_STATUSES.map((status) => ({ key: status, label: STATUS_CONFIG[status].label, count: counts[status] })),
  ]

  return (
    <>
      <PageHeader
        title="My enquiries"
        description="Track the items you’ve asked about and reserved. Sellers reply here."
        actions={
          <Button to="/marketplace" variant="outline">
            Browse marketplace
          </Button>
        }
      />

      <div className="-mx-4 mb-6 overflow-x-auto px-4 sm:mx-0 sm:px-0">
        <ul className="flex w-max gap-2 sm:w-auto sm:flex-wrap" aria-label="Filter by status">
          {tabs.map((tab) => (
            <li key={tab.key}>
              <button
                type="button"
                onClick={() => selectTab(tab.key)}
                aria-pressed={active === tab.key}
                className={cn(
                  'inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-colors',
                  active === tab.key
                    ? 'border-primary bg-primary text-white'
                    : 'border-line bg-surface text-ink-soft hover:border-primary hover:text-primary',
                )}
              >
                {tab.label}
                {!loading && (
                  <span
                    className={cn(
                      'rounded-full px-2 py-0.5 text-xs',
                      active === tab.key ? 'bg-white/20 text-white' : 'bg-sage text-primary',
                    )}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <section aria-live="polite">
        {error ? (
          <EmptyState
            icon={TriangleAlert}
            title="We couldn’t load your enquiries"
            text="Please check your connection and try again."
            action={<Button onClick={refresh}>Try again</Button>}
          />
        ) : loading ? (
          <ul className="flex flex-col gap-4" role="status" aria-label="Loading enquiries">
            {[0, 1, 2].map((item) => (
              <li key={item} className="h-40 animate-pulse rounded-card bg-sage" />
            ))}
          </ul>
        ) : enquiries.length === 0 ? (
          <EmptyState
            icon={ClipboardList}
            title="You haven’t sent any enquiries yet"
            text="Found something you like? Send the seller an enquiry to reserve it."
            action={<Button to="/marketplace">Browse the marketplace</Button>}
          />
        ) : visible.length === 0 ? (
          <EmptyState
            icon={ClipboardList}
            title={`No ${STATUS_CONFIG[active].label.toLowerCase()} enquiries`}
            action={
              <Button variant="outline" onClick={() => selectTab('all')}>
                Show all enquiries
              </Button>
            }
          />
        ) : (
          <ul className="flex flex-col gap-4">
            {visible.map((enquiry) => (
              <li key={enquiry.id}>
                <EnquiryCard enquiry={enquiry} onCancel={handleCancel} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  )
}
