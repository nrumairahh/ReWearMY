import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Heart, MapPin, PackageSearch, Store } from 'lucide-react'
import {
  AiConditionReport,
  ConditionBadge,
  EnquiryPanel,
  ProductGallery,
} from '@/components/product'
import { Avatar, Button, Card, Container, EmptyState, StatusBadge } from '@/components/ui'
import { useAuth } from '@/hooks/useAuth'
import { useEnquiries } from '@/hooks/useEnquiries'
import { useFavourites } from '@/hooks/useFavourites'
import { useListing } from '@/hooks/useListing'
import { cn } from '@/utils/cn'
import { formatPrice } from '@/utils/format'

function BackLink() {
  return (
    <Link
      to="/marketplace"
      className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-ink-soft hover:text-primary"
    >
      <ArrowLeft className="size-4" aria-hidden="true" />
      Back to marketplace
    </Link>
  )
}

function PageSkeleton() {
  return (
    <div className="grid animate-pulse gap-8 lg:grid-cols-2" role="status" aria-label="Loading item">
      <div className="aspect-[4/5] rounded-card bg-sage" />
      <div className="flex flex-col gap-4">
        <div className="h-8 w-3/4 rounded bg-sage" />
        <div className="h-6 w-24 rounded bg-sage" />
        <div className="h-40 rounded-card bg-sage" />
      </div>
    </div>
  )
}

function Fact({ label, children }) {
  return (
    <div className="flex flex-col gap-0.5">
      <dt className="text-xs uppercase tracking-wide text-ink-faint">{label}</dt>
      <dd className="text-sm font-medium text-ink">{children}</dd>
    </div>
  )
}

export default function ProductDetailsPage() {
  const { id } = useParams()
  const { listing, loading, error } = useListing(id)
  const { isAuthenticated } = useAuth()
  const { enquiries, refresh } = useEnquiries(isAuthenticated)
  const { isFavourite, toggle } = useFavourites()

  if (loading) {
    return (
      <Container size="lg" className="py-8 md:py-10">
        <BackLink />
        <PageSkeleton />
      </Container>
    )
  }

  if (error || !listing) {
    return (
      <Container size="lg" className="py-8 md:py-10">
        <BackLink />
        <EmptyState
          icon={PackageSearch}
          title={error ? 'We couldn’t load this item' : 'This item doesn’t exist'}
          text={
            error
              ? 'Please check your connection and try again.'
              : 'It may have been removed by the seller. Have a look at what else is available.'
          }
          action={<Button to="/marketplace">Browse the marketplace</Button>}
        />
      </Container>
    )
  }

  const saved = isFavourite(listing.id)
  const existingEnquiry = enquiries.find(
    (item) => item.listingId === listing.id && ['pending', 'accepted'].includes(item.status),
  )

  return (
    <Container size="lg" className="py-8 md:py-10">
      <BackLink />

      {/* Mobile order: photos, summary + enquiry, description + AI report.
          Desktop: photos and details on the left, summary + enquiry sticky on the right. */}
      <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-x-12">
        <div className="order-1 lg:order-none lg:col-start-1 lg:row-start-1">
          <ProductGallery images={listing.images} title={listing.title} />
        </div>

        <div className="order-3 flex flex-col gap-8 lg:order-none lg:col-start-1 lg:row-start-2">
          <section aria-labelledby="description-heading">
            <h2 id="description-heading" className="mb-2 text-lg md:text-xl">
              Description
            </h2>
            <p className="leading-relaxed text-ink-soft">{listing.description || 'The seller has not added a description yet.'}</p>
          </section>

          <AiConditionReport report={listing.aiReport} />
        </div>

        <div className="order-2 flex flex-col gap-5 lg:sticky lg:top-24 lg:order-none lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start">
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <ConditionBadge condition={listing.condition} />
              {listing.status !== 'available' && <StatusBadge status={listing.status} />}
            </div>
            <h1 className="text-2xl md:text-3xl">{listing.title}</h1>
            <p className="text-3xl font-extrabold text-primary">{formatPrice(listing.price)}</p>
          </div>

          <Card>
            <dl className="grid grid-cols-2 gap-4">
              <Fact label="Size">{listing.size}</Fact>
              <Fact label="Brand">{listing.brand || '—'}</Fact>
              <Fact label="Category">{listing.category}</Fact>
              <Fact label="Location">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="size-3.5 shrink-0 text-ink-faint" aria-hidden="true" />
                  {listing.location || '—'}
                </span>
              </Fact>
              <div className="col-span-2">
                <Fact label="Handover">{listing.handover || 'Arranged with the seller'}</Fact>
              </div>
            </dl>
          </Card>

          <EnquiryPanel
            listing={listing}
            isAuthenticated={isAuthenticated}
            existingEnquiry={existingEnquiry}
            onSent={refresh}
          />

          <Button
            variant="outline"
            fullWidth
            onClick={() => toggle(listing.id)}
            aria-pressed={saved}
            leftIcon={Heart}
            className={cn(saved && '[&_svg]:fill-danger [&_svg]:text-danger')}
          >
            {saved ? 'Saved' : 'Save for later'}
          </Button>

          <Card className="flex items-center gap-3">
            <Avatar name={listing.sellerName} size="lg" />
            <div className="min-w-0">
              <p className="text-xs uppercase tracking-wide text-ink-faint">Sold by</p>
              <p className="truncate font-semibold text-ink">{listing.sellerName}</p>
            </div>
            <Store className="ml-auto size-5 shrink-0 text-ink-faint" aria-hidden="true" />
          </Card>
        </div>
      </div>
    </Container>
  )
}
