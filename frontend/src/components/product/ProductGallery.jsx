import { useState } from 'react'
import { Camera, Shirt } from 'lucide-react'
import { cn } from '@/utils/cn'

/**
 * Main photo with clickable thumbnails. Shows a placeholder when a listing has no photos.
 *   <ProductGallery images={listing.images} title={listing.title} />
 * `images` is an array of URLs; the first is the cover.
 */
export default function ProductGallery({ images = [], title }) {
  const [selected, setSelected] = useState(0)
  const current = images[selected] ?? images[0]

  return (
    <div className="flex flex-col gap-3">
      <div className="relative aspect-[4/5] overflow-hidden rounded-card border border-line bg-sage sm:aspect-square lg:aspect-[4/5]">
        {current ? (
          <img src={current} alt={title} className="size-full object-cover" />
        ) : (
          <div className="grid size-full place-items-center text-primary/40">
            <div className="flex flex-col items-center gap-3">
              <Shirt className="size-20" strokeWidth={1} aria-hidden="true" />
              <p className="flex items-center gap-1.5 text-sm font-medium">
                <Camera className="size-4" aria-hidden="true" />
                No photos yet
              </p>
            </div>
          </div>
        )}
      </div>

      {images.length > 1 && (
        <ul className="grid grid-cols-5 gap-2">
          {images.map((src, index) => (
            <li key={src}>
              <button
                type="button"
                onClick={() => setSelected(index)}
                aria-label={`Show photo ${index + 1} of ${images.length}`}
                aria-current={index === selected}
                className={cn(
                  'aspect-square w-full overflow-hidden rounded-lg border-2 transition-colors',
                  index === selected ? 'border-primary' : 'border-transparent hover:border-sage-strong',
                )}
              >
                <img src={src} alt="" className="size-full object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
