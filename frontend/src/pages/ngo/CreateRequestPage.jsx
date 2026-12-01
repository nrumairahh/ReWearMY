import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Plus, Trash2, TriangleAlert } from 'lucide-react'
import { PageHeader } from '@/components/layout'
import { VerificationNotice } from '@/components/ngo'
import { Button, Card, EmptyState, Input, Select, Textarea } from '@/components/ui'
import { PRIORITY_CONFIG } from '@/config/ngo'
import { CONDITION_CONFIG } from '@/config/condition'
import { CATEGORIES, SIZES } from '@/config/listings'
import { getMyNgo, getRequest, saveRequest } from '@/services/ngoService'
import { useAsync } from '@/hooks/useAsync'

const EMPTY_LINE = { clothingType: '', size: '', condition: 'good', quantity: '1' }

// Form values from a saved request, or a blank form for a new one.
const toForm = (request) =>
  request
    ? {
        title: request.title,
        description: request.description ?? '',
        deadline: request.deadline.slice(0, 10),
        priority: request.priority,
        lines: request.lines.map((line) => ({ ...line, quantity: String(line.quantity) })),
      }
    : { title: '', description: '', deadline: '', priority: 'normal', lines: [EMPTY_LINE] }

/**
 * Screen 13: what clothing the NGO needs, line by line (type, size, condition, quantity).
 * Also used to edit a request (route /ngo/requests/:id/edit). Anyone can save a draft;
 * publishing needs a verified organisation.
 */
export default function CreateRequestPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const editing = Boolean(id)
  const request = useAsync(() => (editing ? getRequest(id) : Promise.resolve(null)), [id])
  const profile = useAsync(() => getMyNgo(), [])
  const [form, setForm] = useState(null)
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState('')
  const [submitting, setSubmitting] = useState('')

  if (request.error || profile.error) {
    return <EmptyState title="We couldn’t load this request" text={(request.error ?? profile.error).message} action={<Button to="/ngo/requests" variant="outline">My requests</Button>} />
  }
  if (request.loading || profile.loading) return <div className="h-64 animate-pulse rounded-card bg-sage" role="status" aria-label="Loading request" />
  if (editing && request.data.status === 'closed') {
    return <EmptyState icon={TriangleAlert} title="This request is closed" text="Closed requests can’t be changed. Create a new request instead." action={<Button to="/ngo/requests/new">New request</Button>} />
  }

  const values = form ?? toForm(request.data)
  const verified = profile.data.verificationStatus === 'verified'
  // Only a draft (or a new request) can be published; an open request just gets its changes saved.
  const canPublish = !editing || request.data.status === 'draft'

  const update = (field) => (event) => setForm({ ...values, [field]: event.target.value })
  const updateLine = (index, field) => (event) =>
    setForm({ ...values, lines: values.lines.map((line, i) => (i === index ? { ...line, [field]: event.target.value } : line)) })
  const addLine = () => setForm({ ...values, lines: [...values.lines, EMPTY_LINE] })
  const removeLine = (index) => setForm({ ...values, lines: values.lines.filter((_, i) => i !== index) })

  const validate = () => {
    const next = {}
    if (!values.title.trim()) next.title = 'Give the request a title.'
    if (!values.deadline) next.deadline = 'Choose a deadline.'
    if (values.lines.some((line) => !line.clothingType || !line.size || !(Number(line.quantity) >= 1))) {
      next.lines = 'Every line needs a clothing type, a size and a quantity of at least 1.'
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const submit = async (publish) => {
    setSubmitError('')
    if (!validate()) return
    setSubmitting(publish ? 'publish' : 'save')
    try {
      await saveRequest(editing ? id : null, values, { publish })
      navigate('/ngo/requests')
    } catch (err) {
      setSubmitError(err.message)
      setSubmitting('')
    }
  }

  const total = values.lines.reduce((sum, line) => sum + (Number(line.quantity) || 0), 0)

  return (
    <>
      <PageHeader title={editing ? 'Edit request' : 'New clothing request'} description="List what you need. Donors see each line when they match their items." />

      <div className="mb-6">
        <VerificationNotice status={profile.data.verificationStatus} note={profile.data.verificationNote} />
      </div>

      <form onSubmit={(event) => event.preventDefault()} noValidate className="grid gap-6 lg:grid-cols-[1fr_2fr]">
        <Card className="flex flex-col gap-5">
          <h2 className="text-lg">Request details</h2>
          <Input label="Title" required value={values.title} onChange={update('title')} error={errors.title} placeholder="e.g. Winter clothing for children" />
          <Input label="Deadline" type="date" required value={values.deadline} onChange={update('deadline')} error={errors.deadline} />
          <Select label="Priority" value={values.priority} onChange={update('priority')}>
            {Object.entries(PRIORITY_CONFIG).map(([value, config]) => (
              <option key={value} value={value}>
                {config.label}
              </option>
            ))}
          </Select>
          <Textarea label="Notes for donors" rows={3} value={values.description} onChange={update('description')} placeholder="Optional: drop-off times, what to avoid" />
        </Card>

        <Card className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg">Clothing needed</h2>
            <span className="text-sm text-ink-soft">{total} piece{total === 1 ? '' : 's'} in total</span>
          </div>

          <ul className="flex flex-col gap-4">
            {values.lines.map((line, index) => (
              <li key={index} className="grid gap-3 rounded-control bg-canvas p-4 ring-1 ring-inset ring-line sm:grid-cols-[1.3fr_0.8fr_1fr_0.7fr_auto] sm:items-end">
                <Select label="Clothing type" required value={line.clothingType} onChange={updateLine(index, 'clothingType')}>
                  <option value="">Choose…</option>
                  {CATEGORIES.map((category) => (
                    <option key={category}>{category}</option>
                  ))}
                </Select>
                <Select label="Size" required value={line.size} onChange={updateLine(index, 'size')}>
                  <option value="">Choose…</option>
                  {SIZES.map((size) => (
                    <option key={size}>{size}</option>
                  ))}
                </Select>
                <Select label="Condition" value={line.condition} onChange={updateLine(index, 'condition')}>
                  {Object.entries(CONDITION_CONFIG).map(([value, config]) => (
                    <option key={value} value={value}>
                      {config.label}
                    </option>
                  ))}
                </Select>
                <Input label="Quantity" type="number" min="1" required value={line.quantity} onChange={updateLine(index, 'quantity')} />
                <Button
                  variant="ghost"
                  size="sm"
                  aria-label={`Remove line ${index + 1}`}
                  disabled={values.lines.length === 1}
                  onClick={() => removeLine(index)}
                  className="sm:mb-0.5"
                >
                  <Trash2 className="size-4" aria-hidden="true" />
                </Button>
              </li>
            ))}
          </ul>

          {errors.lines && (
            <p role="alert" className="text-sm text-danger">
              {errors.lines}
            </p>
          )}
          <Button variant="outline" leftIcon={Plus} onClick={addLine} className="self-start">
            Add a line
          </Button>

          {submitError && (
            <p role="alert" className="text-sm text-danger">
              {submitError}
            </p>
          )}

          <div className="flex flex-col-reverse gap-3 border-t border-line pt-5 sm:flex-row sm:justify-end">
            <Button variant="secondary" loading={submitting === 'save'} onClick={() => submit(false)}>
              {editing && !canPublish ? 'Save changes' : 'Save draft'}
            </Button>
            {canPublish && (
              <Button
                loading={submitting === 'publish'}
                disabled={!verified}
                title={verified ? undefined : 'Available once your organisation is verified'}
                onClick={() => submit(true)}
              >
                Publish request
              </Button>
            )}
          </div>
        </Card>
      </form>
    </>
  )
}
