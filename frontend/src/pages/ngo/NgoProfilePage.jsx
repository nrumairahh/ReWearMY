import { useState } from 'react'
import { PageHeader } from '@/components/layout'
import { VerificationNotice } from '@/components/ngo'
import { Button, Card, EmptyState, Input, StatusBadge, Textarea } from '@/components/ui'
import { getMyNgo, saveMyNgo } from '@/services/ngoService'
import { useAsync } from '@/hooks/useAsync'

const FIELDS = ['name', 'location', 'registrationNo', 'contactName', 'contactEmail', 'description']

/** The organisation's details. Sending them is what starts verification. */
export default function NgoProfilePage() {
  const profile = useAsync(() => getMyNgo(), [])
  const [form, setForm] = useState(null)
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState('')
  const [saved, setSaved] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  if (profile.error) {
    return <EmptyState title="We couldn’t load your organisation" text={profile.error.message} action={<Button onClick={profile.reload}>Try again</Button>} />
  }
  if (profile.loading) return <div className="h-64 animate-pulse rounded-card bg-sage" role="status" aria-label="Loading organisation" />

  const data = profile.data
  const values = form ?? Object.fromEntries(FIELDS.map((field) => [field, data[field] ?? '']))
  const update = (field) => (event) => {
    setSaved(false)
    setForm({ ...values, [field]: event.target.value })
  }

  const submit = async (event) => {
    event.preventDefault()
    setSubmitError('')
    if (!values.name.trim()) {
      setErrors({ name: 'Enter the organisation name.' })
      return
    }
    setErrors({})
    setSubmitting(true)
    try {
      await saveMyNgo(values)
      setSaved(true)
      setForm(null)
      profile.reload()
    } catch (err) {
      setSubmitError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <PageHeader title="Organisation details" description="Keep these up to date. Admins check them before your requests can be published." actions={<StatusBadge status={data.verificationStatus} />} />

      <div className="mb-6">
        <VerificationNotice status={data.verificationStatus} note={data.verificationNote} />
      </div>

      <Card as="form" onSubmit={submit} noValidate className="mx-auto flex max-w-2xl flex-col gap-5">
        <Input label="Organisation name" required value={values.name} onChange={update('name')} error={errors.name} />
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Location" value={values.location} onChange={update('location')} placeholder="e.g. Kuching, Sarawak" />
          <Input label="Registration number" value={values.registrationNo} onChange={update('registrationNo')} hint="As on your registration certificate" />
          <Input label="Contact person" value={values.contactName} onChange={update('contactName')} />
          <Input label="Contact email" type="email" value={values.contactEmail} onChange={update('contactEmail')} />
        </div>
        <Textarea label="About the organisation" rows={4} value={values.description} onChange={update('description')} />

        {submitError && (
          <p role="alert" className="text-sm text-danger">
            {submitError}
          </p>
        )}
        {saved && (
          <p role="status" className="text-sm text-primary">
            Saved.
          </p>
        )}
        <Button type="submit" size="lg" fullWidth loading={submitting}>
          Save details
        </Button>
      </Card>
    </>
  )
}
