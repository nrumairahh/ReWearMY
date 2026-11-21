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
}
