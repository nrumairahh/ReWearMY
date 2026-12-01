import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { HandHeart, Recycle, Store, TriangleAlert } from 'lucide-react'
import { PageHeader } from '@/components/layout'
import { Button, Card, EmptyState } from '@/components/ui'
import { availableQty, canPublishResale, choosePath, getItem } from '@/services/clothingService'
import { useAsync } from '@/hooks/useAsync'
import { cn } from '@/utils/cn'

const REPAIR_TIPS = [
  'Small tears and loose seams: a tailor can usually fix these for less than the item’s value.',
  'Stained or worn beyond repair: recycle the fabric through a textile collection point.',
  'Pieces with no value left: put them in a clothing-recycling bin rather than the general rubbish.',
]

/**
 * Step 3: the seller picks ReSell, ReGive or repair/recycling. ReSell is only offered
 * when the assessment allows it, so an item can't be routed to an impossible path.
 */
export default function RedistributionPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const item = useAsync(() => getItem(id), [id])
  const [busy, setBusy] = useState('')
  const [error, setError] = useState('')
  const [repairOpen, setRepairOpen] = useState(false)

  if (item.error) {
    return (
      <EmptyState icon={TriangleAlert} title="We couldn’t load this item" text={item.error.message} action={<Button to="/sell/capture" variant="outline">Back to capture</Button>} />
    )
  }
  if (item.loading) return <div className="h-64 animate-pulse rounded-card bg-sage" role="status" aria-label="Loading item" />

  const resellable = canPublishResale(item.data)
  const available = availableQty(item.data)

  const select = async (path, destination) => {
    setBusy(path)
    setError('')
    try {
      await choosePath(id, path)
      if (destination) navigate(destination)
      else setRepairOpen(true)
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy('')
    }
  }

  const options = [
    {
      key: 'resell',
      icon: Store,
      title: 'ReSell',
      text: 'List it for sale. Buyers pay you directly and arrange the handover.',
      enabled: resellable && available > 0,
      reason: !resellable ? 'Not available for this grade or while it waits for review.' : 'Every piece is already committed.',
      action: () => select('resell', `/sell/items/${id}/list`),
    },
    {
      key: 'regive',
      icon: HandHeart,
      title: 'ReGive',
      text: 'Donate to an NGO that has an open request for this kind of item.',
      enabled: available > 0,
      reason: 'Every piece is already listed or reserved.',
      action: () => select('regive', `/donate/items/${id}/matches`),
    },
    {
      key: 'repair',
      icon: Recycle,
      title: 'Repair or recycle',
      text: 'Guidance for items that need fixing or have reached the end of their use.',
      enabled: true,
      reason: '',
      action: () => select('repair'),
    },
  ]

  return (
    <>
      <PageHeader title="Choose what happens next" description={`${item.data.title} · ${available} of ${item.data.quantity} piece${item.data.quantity === 1 ? '' : 's'} free`} />

      {error && (
        <p role="alert" className="mb-4 text-sm text-danger">
          {error}
        </p>
      )}

      <ul className="grid gap-4 md:grid-cols-3">
        {options.map((option) => (
          <li key={option.key}>
            <Card as="article" className={cn('flex h-full flex-col gap-4', !option.enabled && 'opacity-70')}>
              <span className="grid size-12 place-items-center rounded-full bg-sage text-primary">
                <option.icon className="size-6" aria-hidden="true" />
              </span>
              <h2 className="text-lg">{option.title}</h2>
              <p className="flex-1 text-sm text-ink-soft">{option.text}</p>
              {!option.enabled && <p className="text-sm text-ink-soft">{option.reason}</p>}
              <Button
                fullWidth
                variant={option.key === 'resell' ? 'primary' : 'outline'}
                disabled={!option.enabled}
                loading={busy === option.key}
                onClick={option.action}
              >
                {option.key === 'repair' ? 'Show guidance' : `Continue with ${option.title}`}
              </Button>
            </Card>
          </li>
        ))}
      </ul>

      {repairOpen && (
        <Card className="mt-6">
          <h2 className="text-lg">Repair and recycling</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-ink-soft">
            {REPAIR_TIPS.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
          <Button to="/sell/listings" variant="outline" className="mt-5">
            Back to my listings
          </Button>
        </Card>
      )}
    </>
  )
}
