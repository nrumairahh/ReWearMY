import { cn } from '@/utils/cn'
import ProductCard from './ProductCard'

/**
 * Responsive grid of ProductCards: 2 columns on mobile, 3 on tablet, 4 on desktop.
 *   <ProductGrid listings={listings} />
 */
export default function ProductGrid({ listings, className }) {
  return (
    <ul className={cn('grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4', className)}>
      {listings.map((listing) => (
        <li key={listing.id}>
          <ProductCard listing={listing} />
        </li>
      ))}
    </ul>
  )
}
