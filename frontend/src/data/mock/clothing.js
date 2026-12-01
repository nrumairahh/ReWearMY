/**
 * Sample seller-side data (used while VITE_USE_MOCK=true).
 *
 * Item shape (to confirm with the backend developer):
 *   { id, title, brand, category, size, quantity, declaredCondition, description,
 *     photos: { front, back, closeup }, assessment, path, listing, donations, createdAt }
 * assessment: null | { status, proposedGrade, defects, confidence, reviewStatus, generatedAt }
 * path: null | 'resell' | 'regive' | 'repair'
 * listing: null | { id, price, status: 'active' | 'withdrawn' | 'sold' }
 * donations: [{ id, requestId, ngoName, quantity, status: 'reserved' | 'delivered' | 'received' | 'cancelled' }]
 *
 * The AI report below is a MOCK sample for the demo only. In the live app it comes
 * from Person 3's inference service through the backend.
 */
export const MOCK_ITEMS = [
  {
    id: 'itm-001',
    title: 'Floral Midi Skirt',
    brand: 'Uniqlo',
    category: 'Bottoms',
    size: 'M',
    quantity: 1,
    declaredCondition: 'good',
    description: 'Worn twice, no stains. Elastic waist.',
    photos: { front: '/placeholder.svg', back: '/placeholder.svg', closeup: '/placeholder.svg' },
    assessment: {
      status: 'completed',
      proposedGrade: 'good',
      defects: { holes: 0, spots: 1 },
      confidence: 0.91,
      reviewStatus: 'auto',
      generatedAt: '2026-11-28T10:00:00Z',
    },
    path: null,
    listing: null,
    donations: [],
    createdAt: '2026-11-28T09:40:00Z',
  },
  {
    id: 'itm-002',
    title: 'Cable Knit Cardigan',
    brand: 'H&M',
    category: 'Tops',
    size: 'L',
    quantity: 2,
    declaredCondition: 'good',
    description: 'Two matching cardigans, lightly pilled.',
    photos: { front: '/placeholder.svg', back: '/placeholder.svg', closeup: '/placeholder.svg' },
    assessment: {
      status: 'completed',
      proposedGrade: 'fair',
      defects: { holes: 1, spots: 3 },
      confidence: 0.58,
      reviewStatus: 'manual_review',
      generatedAt: '2026-11-29T12:00:00Z',
    },
    path: null,
    listing: null,
    donations: [],
    createdAt: '2026-11-29T11:20:00Z',
  },
  {
    id: 'itm-003',
    title: 'Batik Kurung Blouse',
    brand: 'Local maker',
    category: 'Traditional',
    size: 'S',
    quantity: 3,
    declaredCondition: 'like_new',
    description: 'Never worn. Bought as a set of three.',
    photos: { front: '/placeholder.svg', back: '/placeholder.svg', closeup: '/placeholder.svg' },
    assessment: null,
    path: 'resell',
    listing: { id: 'lst-own-001', title: 'Batik Kurung Blouse', description: 'Never worn, size S.', price: 45, quantity: 1, status: 'active' },
    donations: [{ id: 'don-001', requestId: 'ngo-001', ngoName: 'Rumah Kasih Kuching', quantity: 1, status: 'reserved' }],
    createdAt: '2026-11-25T08:00:00Z',
  },
]

/** Buyer enquiries on this seller's listings. */
export const MOCK_SELLER_ENQUIRIES = [
  {
    id: 'senq-001',
    listingId: 'lst-own-001',
    listingTitle: 'Batik Kurung Blouse',
    buyerName: 'Farah A.',
    message: 'Hi, is the S size still available? Can I collect in Kuching on Sunday?',
    status: 'pending',
    sellerNote: null,
    createdAt: '2026-11-30T13:15:00Z',
  },
]
