import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { TriangleAlert } from 'lucide-react'
import { PageHeader } from '@/components/layout'
import { Button, Card, EmptyState, Input, Textarea } from '@/components/ui'
import { availableQty, createListing, getItem } from '@/services/clothingService'
import { useAsync } from '@/hooks/useAsync'

/**
 * Step 4 (ReSell): title, description, price and quantity for a resale listing.
 * Quantity can't go past what is still free, so the same pieces can't be sold twice.
 */
export default function CreateListingPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const item = useAsync(() => getItem(id), [id])
  const [form, setForm] = useState(null)
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (item.error) {
    return <EmptyState icon={TriangleAlert} title="We couldn’t load this item" text={item.error.message} action={<Button to="/sell/listings" variant="outline">My listings</Button>} />
  }
  if (item.loading) return <div className="h-64 animate-pulse rounded-card bg-sage" role="status" aria-label="Loading item" />

  const available = availableQty(item.data)
  // Fill the form from the item the first time it loads.
  const values = form ?? { title: item.data.title, description: item.data.description ?? '', price: '', quantity: String(Math.max(available, 1)) }
  const update = (field) => (event) => setForm({ ...values, [field]: event.target.value })

  const validate = () => {
    const next = {}
    if (!values.title.trim()) next.title = 'Give the listing a title.'
    if (!(Number(values.price) > 0)) next.price = 'Enter a price above RM 0.'
    if (!(Number(values.quantity) >= 1 && Number(values.quantity) <= available)) {
      next.quantity = `Enter between 1 and ${available}.`
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitError('')
    if (!validate()) return
    setSubmitting(true)
    try {
      await createListing(id, values)
      navigate('/sell/listings')
    } catch (err) {
      setSubmitError(err.message)
      setSubmitting(false)
    }
  }

  return (
    <>
      <PageHeader title="Create resale listing" description={`${item.data.size} · ${available} piece${available === 1 ? '' : 's'} free to list`} />

      <Card as="form" onSubmit={handleSubmit} noValidate className="mx-auto flex max-w-2xl flex-col gap-5">
        <Input label="Title" required value={values.title} onChange={update('title')} error={errors.title} />
        <Textarea label="Description" rows={4} value={values.description} onChange={update('description')} />
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Price (RM)" type="number" min="1" step="0.5" required value={values.price} onChange={update('price')} error={errors.price} />
          <Input
            label="Pieces to sell"
            type="number"
            min="1"
            max={available}
            required
            hint={`Up to ${available} free`}
            value={values.quantity}
            onChange={update('quantity')}
            error={errors.quantity}
          />
        </div>

        {submitError && (
          <p role="alert" className="text-sm text-danger">
            {submitError}
          </p>
        )}
        <Button type="submit" size="lg" fullWidth loading={submitting}>
          Publish listing
        </Button>
      </Card>
    </>
  )
}
