import { Link } from 'react-router-dom'
import { TriangleAlert } from 'lucide-react'

/**
 * Tells an NGO why it can't publish yet. Shows nothing once the organisation is verified.
 *   <VerificationNotice status={profile.verificationStatus} note={profile.verificationNote} />
 */
export default function VerificationNotice({ status, note }) {
  if (status === 'verified') return null

  const message = {
    unverified: (
      <>
        Your organisation isn’t verified yet. You can save drafts, but publishing unlocks after an admin checks your details.{' '}
        <Link to="/ngo/profile" className="font-semibold underline">
          Add your details
        </Link>
      </>
    ),
    pending: 'Your details are with the admin team. Publishing unlocks once they’re verified.',
    rejected: `Verification wasn’t approved${note ? `: ${note}` : '.'} Update your details and send them again.`,
  }[status]

  if (!message) return null

  return (
    <div role="status" className="flex items-start gap-3 rounded-card bg-warning-soft p-4 text-sm text-warning">
      <TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      <p>{message}</p>
    </div>
  )
}
