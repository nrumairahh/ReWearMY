/** Statuses in the order they appear in tabs and summaries. Labels live in src/config/status.js. */
export const ENQUIRY_STATUSES = ['pending', 'accepted', 'declined', 'cancelled']

/** { pending: 1, accepted: 2, declined: 0, cancelled: 1 } for a list of enquiries. */
export function countByStatus(enquiries) {
  const counts = Object.fromEntries(ENQUIRY_STATUSES.map((status) => [status, 0]))
  enquiries.forEach((enquiry) => {
    if (enquiry.status in counts) counts[enquiry.status] += 1
  })
  return counts
}
