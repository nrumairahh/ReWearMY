import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { CalendarDays, HandHeart, MapPin, TriangleAlert } from 'lucide-react'
import { PageHeader } from '@/components/layout'
import { Button, Card, EmptyState, Input } from '@/components/ui'
import { availableQty, getEligibleNgoRequests, getItem, reserveDonation } from '@/services/clothingService'
import { useAsync } from '@/hooks/useAsync'
import { formatDate } from '@/utils/format'

/**
 * Step 4 (ReGive): NGO requests that match this item. The donor reserves some of the
 * free pieces for one request. Pieces can't be reserved twice (see committedQty).
 */
export default function NgoMatchingPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const item = useAsync(() => getItem(id), [id])
  const matches = useAsync(() => getEligibleNgoRequests(id), [id])
  const [quantities, setQuantities] = useState({})
  const [errors, setErrors] = useState({})
  const [busy, setBusy] = useState('')

  if (item.error || matches.error) {
    return (
      <EmptyState
        icon={TriangleAlert}
        title="We couldn’t load the matches"
        text={(item.error || matches.error).message}
        action={<Button onClick={matches.reload} variant="outline">Try again</Button>}
      />
    )
  }
  if (item.loading || matches.loading) return <div className="h-64 animate-pulse rounded-card bg-sage" role="status" aria-label="Loading matches" />

  const available = availableQty(item.data)

  const reserve = async (request) => {
    const quantity = Number(quantities[request.id] ?? 1)
    if (!(quantity >= 1 && quantity <= Math.min(available, request.quantityRemaining))) {
      setErrors({ ...errors, [request.id]: `Choose between 1 and ${Math.min(available, request.quantityRemaining)}.` })
      return
    }
    setBusy(request.id)
    setErrors({ ...errors, [request.id]: '' })
    try {
      await reserveDonation(id, request.id, quantity)
      navigate('/donate/tracking')
    } catch (err) {
      setErrors({ ...errors, [request.id]: err.message })
      setBusy('')
    }
  }

  return (
    <>
      <PageHeader title="NGO matches" description={`${item.data.title} · ${available} piece${available === 1 ? '' : 's'} free to donate`} />

      {matches.data.length === 0 ? (
        <EmptyState
          icon={HandHeart}
          title="No open NGO requests for this item"
          text="Requests appear here when an NGO needs this kind of clothing. You can still choose ReSell or repair."
          action={<Button to={`/sell/items/${id}/path`} variant="outline">Choose another path</Button>}
        />
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {matches.data.map((request) => (
            <li key={request.id}>
              <Card as="article" className="flex h-full flex-col gap-4">
                <div>
                  <h2 className="text-lg">{request.ngoName}</h2>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-ink-soft">
                    <MapPin className="size-4" aria-hidden="true" />
                    {request.location}
                  </p>
                </div>
                <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-soft">
                  <li>
                    Still needs <span className="font-semibold text-ink">{request.quantityRemaining}</span> of {request.quantityNeeded}
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CalendarDays className="size-4" aria-hidden="true" />
                    Until {formatDate(request.deadline)}
                  </li>
                </ul>

                <div className="mt-auto grid gap-3 sm:grid-cols-[8rem_1fr] sm:items-end">
                  <Input
                    label="Pieces"
                    type="number"
                    min="1"
                    max={Math.min(available, request.quantityRemaining)}
                    value={quantities[request.id] ?? '1'}
                    onChange={(event) => setQuantities({ ...quantities, [request.id]: event.target.value })}
                    error={errors[request.id]}
                  />
                  <Button loading={busy === request.id} disabled={available < 1} onClick={() => reserve(request)}>
                    Reserve for this NGO
                  </Button>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
