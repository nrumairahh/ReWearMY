import { Link } from 'react-router-dom'
import { Heart, MapPin, Shirt } from 'lucide-react'
import { Card, StatusBadge } from '@/components/ui'
import { useFavourites } from '@/hooks/useFavourites'
import { cn } from '@/utils/cn'
import { formatPrice } from '@/utils/format'
import ConditionBadge from './ConditionBadge'

/**
 * Marketplace listing card. The whole card links to /marketplace/:id,
 * and the heart saves it (kept in the browser for now, see useFavourites).
 *
 *   <ProductCard listing={listing} />
 *
 * Expected listing fields: id, title, price, size, condition, status,
 * imageUrl (nullable), location (optional).
 */
export default function ProductCard({ listing }) {
  const { id, title, price, size, condition, status, imageUrl, location } = listing
  const { isFavourite, toggle } = useFavourites()
  const saved = isFavourite(id)
  const unavailable = status && status !== 'available'

  return (
    <Card as="article" padding="none" hoverable className="group relative overflow-hidden">
      <div className="relative aspect-[4/5] bg-sage">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={title}
            loading="lazy"
            className="size-full object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="grid size-full place-items-center text-primary/40" aria-hidden="true">
            <Shirt className="size-14" strokeWidth={1.25} />
          </div>
        )}
        <ConditionBadge condition={condition} className="absolute left-3 top-3 shadow-sm" />
        {unavailable && <StatusBadge status={status} className="absolute bottom-3 left-3 bg-surface shadow-sm" />}
      </div>

      {/* Sits above the stretched link so it can be clicked on its own */}
      <button
        type="button"
        onClick={() => toggle(id)}
        aria-pressed={saved}
        aria-label={saved ? `Remove ${title} from saved` : `Save ${title}`}
        className="absolute right-3 top-3 z-10 grid size-9 place-items-center rounded-full bg-surface/90 text-ink-soft shadow-sm transition-colors hover:text-danger"
      >
        <Heart className={cn('size-4.5', saved && 'fill-danger text-danger')} aria-hidden="true" />
      </button>

      <div className="flex flex-col gap-1.5 p-4">
        <p className="text-base font-bold text-primary">{formatPrice(price)}</p>
        <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-ink md:text-base">
          {/* Stretched link: makes the whole card clickable while staying one real link */}
          <Link
            to={`/marketplace/${id}`}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
          >
            {title}
          </Link>
        </h3>
        <p className="text-xs text-ink-soft">Size {size}</p>
        {location && (
          <p className="flex items-center gap-1 text-xs text-ink-faint">
            <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{location}</span>
          </p>
        )}
      </div>
    </Card>
  )
}
