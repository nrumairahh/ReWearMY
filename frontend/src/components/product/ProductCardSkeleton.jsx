import { Card } from '@/components/ui'

/** Grey placeholder shown while listings load. Same size as <ProductCard />. */
export default function ProductCardSkeleton() {
  return (
    <Card padding="none" className="animate-pulse overflow-hidden" aria-hidden="true">
      <div className="aspect-[4/5] bg-sage" />
      <div className="flex flex-col gap-2 p-4">
        <div className="h-4 w-16 rounded bg-sage" />
        <div className="h-4 w-full rounded bg-sage" />
        <div className="h-3 w-1/2 rounded bg-sage" />
      </div>
    </Card>
  )
}
