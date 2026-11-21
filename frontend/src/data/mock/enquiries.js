/**
 * Sample enquiries for the demo buyer (used when VITE_USE_MOCK=true).
 * Shape (to confirm with the backend developer and the seller-side teammate):
 *   { id, listingId, listing: { id, title, price, size, imageUrl, sellerName },
 *     message, status, sellerNote, createdAt, updatedAt }
 * status: 'pending' | 'accepted' | 'declined' | 'cancelled'  (see src/config/status.js)
 */
export const MOCK_ENQUIRIES = [
  {
    id: 'enq-001',
    listingId: 'lst-003',
    listing: { id: 'lst-003', title: 'Linen Midi Wrap Dress', price: 58, size: 'S', imageUrl: null, sellerName: 'Nurul H.' },
    message: 'Hi! Is this still available? I can meet in JB this weekend.',
    status: 'pending',
    sellerNote: null,
    createdAt: '2026-11-20T09:30:00Z',
    updatedAt: '2026-11-20T09:30:00Z',
  },
  {
    id: 'enq-002',
    listingId: 'lst-006',
    listing: { id: 'lst-006', title: 'Canvas Utility Jacket', price: 65, size: 'L', imageUrl: null, sellerName: 'Kevin S.' },
    message: 'Hello, could we do a pickup in Kota Kinabalu on Saturday?',
    status: 'accepted',
    sellerNote: 'Sure! Saturday 2pm at Suria Sabah, near the main entrance.',
    createdAt: '2026-11-18T14:10:00Z',
    updatedAt: '2026-11-19T08:05:00Z',
  },
  {
    id: 'enq-003',
    listingId: 'lst-004',
    listing: { id: 'lst-004', title: 'Oversized Knit Cardigan', price: 42.5, size: 'XL', imageUrl: null, sellerName: 'Jia Wei L.' },
    message: 'Is the cardigan still available?',
    status: 'declined',
    sellerNote: 'Sorry, this one has been reserved for another buyer.',
    createdAt: '2026-11-16T16:45:00Z',
    updatedAt: '2026-11-17T10:00:00Z',
  },
  {
    id: 'enq-004',
    listingId: 'lst-010',
    listing: { id: 'lst-010', title: 'Plain White Cotton Tee', price: 15, size: 'L', imageUrl: null, sellerName: 'Amir K.' },
    message: 'Can I reserve this tee?',
    status: 'cancelled',
    sellerNote: null,
    createdAt: '2026-11-12T11:20:00Z',
    updatedAt: '2026-11-12T18:00:00Z',
  },
]
