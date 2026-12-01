/**
 * Label + colour tone for every status shown with <StatusBadge />.
 *
 * NOTE: the enquiry statuses (pending / accepted / declined / cancelled) are a
 * proposal. Confirm them with the teammate building seller-side enquiry
 * handling and the backend developer, then update this one file.
 *
 * Tones map to <Badge tone="..." />: sage | solid | warning | danger | neutral
 */
export const STATUS_CONFIG = {
  // Enquiry / reservation status
  pending: { label: 'Pending', tone: 'warning' },
  accepted: { label: 'Accepted', tone: 'sage' },
  declined: { label: 'Declined', tone: 'danger' },
  cancelled: { label: 'Cancelled', tone: 'neutral' },

  // Listing availability
  available: { label: 'Available', tone: 'sage' },
  reserved: { label: 'Reserved', tone: 'warning' },
  sold: { label: 'Sold', tone: 'neutral' },
  active: { label: 'Active', tone: 'sage' },
  withdrawn: { label: 'Withdrawn', tone: 'neutral' },

  // Item assessment
  assessing: { label: 'Assessing', tone: 'warning' },
  manual_review: { label: 'Manual review', tone: 'warning' },

  // Donation progress and receipt outcome
  delivered: { label: 'Delivered', tone: 'solid' },
  received: { label: 'Received', tone: 'sage' },
  partially_accepted: { label: 'Partly accepted', tone: 'warning' },
  rejected: { label: 'Rejected', tone: 'danger' },

  // NGO clothing request
  draft: { label: 'Draft', tone: 'neutral' },
  open: { label: 'Open', tone: 'sage' },
  paused: { label: 'Paused', tone: 'warning' },
  suspended: { label: 'Suspended', tone: 'danger' },
  closed: { label: 'Closed', tone: 'neutral' },

  // NGO verification
  unverified: { label: 'Not verified', tone: 'neutral' },
  verified: { label: 'Verified', tone: 'sage' },
}
