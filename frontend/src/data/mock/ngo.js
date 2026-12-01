/**
 * Sample NGO-side data (used while VITE_USE_MOCK=true).
 *
 * NGO profile: { id, name, location, registrationNo, contactName, contactEmail, description,
 *                verificationStatus: 'unverified' | 'pending' | 'verified' | 'rejected',
 *                verificationNote, submittedAt, verifiedAt }
 * Request: { id, ngoId, title, priority: 'normal' | 'high' | 'urgent', deadline,
 *            status: 'draft' | 'open' | 'paused' | 'closed', moderationNote, lines, createdAt, updatedAt }
 * Request line: { id, clothingType, size, condition, quantity }
 *
 * Totals on a request (quantityNeeded, quantityRemaining, ...) are derived from its lines and
 * donations in services/mockStore.js. Do not store them here.
 */
export const MOCK_NGO_PROFILES = [
  {
    id: 'ngo-001',
    name: 'Rumah Kasih Kuching',
    location: 'Kuching, Sarawak',
    registrationNo: 'PPM-000-12345',
    contactName: 'Aisyah Rahman',
    contactEmail: 'contact@rumahkasih.example',
    description: 'Shelter and daily care for families in Kuching.',
    verificationStatus: 'verified',
    verificationNote: null,
    submittedAt: '2026-10-02T09:00:00Z',
    verifiedAt: '2026-10-05T14:30:00Z',
  },
  {
    id: 'ngo-002',
    name: 'Pusat Anak Yatim Ampang',
    location: 'Ampang, Selangor',
    registrationNo: 'PPM-000-67890',
    contactName: 'Hafiz Ismail',
    contactEmail: 'hello@payampang.example',
    description: 'After-school care and clothing support for children.',
    verificationStatus: 'pending',
    verificationNote: null,
    submittedAt: '2026-11-27T11:00:00Z',
    verifiedAt: null,
  },
  {
    id: 'ngo-003',
    name: 'Kampung Harapan Penang',
    location: 'Penang',
    registrationNo: '',
    contactName: 'Lim Mei Ling',
    contactEmail: 'info@kampungharapan.example',
    description: '',
    verificationStatus: 'unverified',
    verificationNote: null,
    submittedAt: null,
    verifiedAt: null,
  },
]

export const MOCK_NGO_REQUESTS = [
  {
    id: 'ngo-req-001',
    ngoId: 'ngo-001',
    title: 'Winter clothing for children',
    priority: 'high',
    deadline: '2026-12-20T00:00:00Z',
    status: 'open',
    moderationNote: null,
    lines: [
      { id: 'ln-001', clothingType: 'Tops', size: 'M', condition: 'good', quantity: 8 },
      { id: 'ln-002', clothingType: 'Bottoms', size: 'S', condition: 'good', quantity: 6 },
      { id: 'ln-003', clothingType: 'Traditional', size: 'M', condition: 'good', quantity: 6 },
    ],
    createdAt: '2026-11-20T08:00:00Z',
    updatedAt: '2026-11-20T08:00:00Z',
  },
  {
    id: 'ngo-req-002',
    ngoId: 'ngo-002',
    title: 'Dresses and jackets for teens',
    priority: 'normal',
    deadline: '2026-12-10T00:00:00Z',
    status: 'draft',
    moderationNote: null,
    lines: [
      { id: 'ln-004', clothingType: 'Dresses', size: 'M', condition: 'fair', quantity: 5 },
      { id: 'ln-005', clothingType: 'Outerwear', size: 'L', condition: 'good', quantity: 5 },
    ],
    createdAt: '2026-11-28T10:00:00Z',
    updatedAt: '2026-11-28T10:00:00Z',
  },
]

/**
 * Platform-wide account count for the admin report. A sample figure: the live value comes
 * from the backend's user table.
 */
export const MOCK_PLATFORM_USERS = 412
