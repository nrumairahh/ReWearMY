import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Camera, ImagePlus } from 'lucide-react'
import { PageHeader } from '@/components/layout'
import { Button, Card, Input, Select, Textarea } from '@/components/ui'
import { CONDITION_CONFIG } from '@/config/condition'
import { CATEGORIES, SIZES } from '@/config/listings'
import { createItem, uploadItemPhotos } from '@/services/clothingService'

const PHOTO_VIEWS = [
  { key: 'front', label: 'Front', required: true },
  { key: 'back', label: 'Back', required: true },
  { key: 'closeup', label: 'Close-up of any marks', required: false },
]

const EMPTY_FORM = { title: '', brand: '', category: '', size: '', quantity: '1', declaredCondition: '', description: '' }

/** One photo picker with a preview. Keeps the preview URL in step with the chosen file. */
function PhotoSlot({ label, required, file, onChange }) {
  // Not revoked on unmount: StrictMode unmounts once in development and would break the preview.
  const preview = useMemo(() => (file ? URL.createObjectURL(file) : null), [file])

  return (
    <label className="group flex cursor-pointer flex-col gap-2">
      <span className="text-sm font-medium text-ink">
        {label}
        {required && <span className="text-danger"> *</span>}
      </span>
      <span className="grid aspect-[3/4] place-items-center overflow-hidden rounded-card border border-dashed border-line bg-sage text-primary transition-colors group-hover:border-primary focus-within:ring-2 focus-within:ring-primary/40">
        {preview ? (
          <img src={preview} alt={`${label} photo preview`} className="size-full object-cover" />
        ) : (
          <span className="flex flex-col items-center gap-2 text-sm text-ink-soft">
            <ImagePlus className="size-7 text-primary/60" aria-hidden="true" />
            Add photo
          </span>
        )}
      </span>
      <input
        type="file"
        accept="image/*"
        capture="environment"
        className="sr-only"
        onChange={(event) => onChange(event.target.files?.[0] ?? null)}
      />
    </label>
  )
}

/**
 * Step 1 of the seller journey: item details and the front, back and close-up photos.
 * On submit the item is created, the photos are uploaded and the AI assessment starts.
 */
export default function ClothingCapturePage() {
  const navigate = useNavigate()
  const [form, setForm] = useState(EMPTY_FORM)
  const [photos, setPhotos] = useState({ front: null, back: null, closeup: null })
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const update = (field) => (event) => setForm((current) => ({ ...current, [field]: event.target.value }))

  const validate = () => {
    const next = {}
    if (!form.title.trim()) next.title = 'Give the item a name.'
    if (!form.category) next.category = 'Choose a category.'
    if (!form.size) next.size = 'Choose a size.'
    if (!form.declaredCondition) next.declaredCondition = 'Tell us the condition you think it is in.'
    if (!(Number(form.quantity) >= 1)) next.quantity = 'Enter at least 1.'
    if (!photos.front) next.front = 'The front photo is required.'
    if (!photos.back) next.back = 'The back photo is required.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitError('')
    if (!validate()) return
    setSubmitting(true)
    try {
      const { id } = await createItem({ ...form, quantity: Number(form.quantity) })
      await uploadItemPhotos(id, photos)
      navigate(`/sell/items/${id}/assessment`)
    } catch (err) {
      setSubmitError(err.message)
      setSubmitting(false)
    }
  }

  return (
    <>
      <PageHeader
        title="Capture an item"
        description="Add the front, back and any close-up of marks. Our AI checks the condition next."
      />

      <form onSubmit={handleSubmit} noValidate className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        <Card className="flex flex-col gap-5">
          <h2 className="text-lg">Photos</h2>
          <div className="grid grid-cols-3 gap-3">
            {PHOTO_VIEWS.map((view) => (
              <div key={view.key} className="flex flex-col gap-1">
                <PhotoSlot
                  label={view.label}
                  required={view.required}
                  file={photos[view.key]}
                  onChange={(file) => setPhotos((current) => ({ ...current, [view.key]: file }))}
                />
                {errors[view.key] && (
                  <p role="alert" className="text-xs text-danger">
                    {errors[view.key]}
                  </p>
                )}
              </div>
            ))}
          </div>
          <p className="flex items-center gap-2 text-sm text-ink-soft">
            <Camera className="size-4 shrink-0 text-primary" aria-hidden="true" />
            Photos in good daylight, on a plain background, show the condition best.
          </p>
        </Card>

        <Card className="flex flex-col gap-5">
          <h2 className="text-lg">Item details</h2>
          <Input label="Name" required value={form.title} onChange={update('title')} error={errors.title} placeholder="e.g. Floral midi skirt" />
          <Input label="Brand" value={form.brand} onChange={update('brand')} placeholder="Optional" />
          <div className="grid gap-4 sm:grid-cols-2">
            <Select label="Category" required value={form.category} onChange={update('category')} error={errors.category}>
              <option value="">Choose…</option>
              {CATEGORIES.map((category) => (
                <option key={category}>{category}</option>
              ))}
            </Select>
            <Select label="Size" required value={form.size} onChange={update('size')} error={errors.size}>
              <option value="">Choose…</option>
              {SIZES.map((size) => (
                <option key={size}>{size}</option>
              ))}
            </Select>
            <Select
              label="Condition (your view)"
              required
              value={form.declaredCondition}
              onChange={update('declaredCondition')}
              error={errors.declaredCondition}
            >
              <option value="">Choose…</option>
              {Object.entries(CONDITION_CONFIG).map(([value, config]) => (
                <option key={value} value={value}>
                  {config.label}
                </option>
              ))}
            </Select>
            <Input
              label="Pieces"
              type="number"
              min="1"
              required
              value={form.quantity}
              onChange={update('quantity')}
              error={errors.quantity}
            />
          </div>
          <Textarea label="Description" rows={3} value={form.description} onChange={update('description')} placeholder="Anything a buyer or NGO should know" />

          {submitError && (
            <p role="alert" className="text-sm text-danger">
              {submitError}
            </p>
          )}
          <Button type="submit" size="lg" fullWidth loading={submitting}>
            Save and check condition
          </Button>
        </Card>
      </form>
    </>
  )
}
