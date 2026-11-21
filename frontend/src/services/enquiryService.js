import { MOCK_ENQUIRIES } from '@/data/mock/enquiries'
import { MOCK_LISTINGS } from '@/data/mock/listings'
import { USE_MOCK, apiRequest } from './apiClient'

const delay = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms))

// ---- Mock storage -----------------------------------------------------------
// In mock mode enquiries live in localStorage so a created enquiry shows up on
// the Enquiries page and survives a refresh. Falls back to memory if storage is blocked.
const STORAGE_KEY = 'rewearmy:mock-enquiries'
let memory = null

function loadMock() {
  if (memory) return memory
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) memory = JSON.parse(raw)
  } catch {
    // ignore, fall through to the seed data
  }
  memory ??= MOCK_ENQUIRIES
  return memory
}

function saveMock(list) {
  memory = list
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
  } catch {
    // Ignore: kept in memory for this page view.
  }
}

const ACTIVE = ['pending', 'accepted']

// ---- Public API -------------------------------------------------------------

/**
 * The signed-in buyer's enquiries, newest first.
 * Backend (to confirm): GET /enquiries/me  -> array shaped like src/data/mock/enquiries.js
 */
export async function getMyEnquiries() {
  if (!USE_MOCK) return apiRequest('/enquiries/me')
  await delay()
  return [...loadMock()].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
}

/**
 * Send an enquiry / reservation request for a listing. No payment is involved:
 * the buyer and seller arrange the handover between themselves.
 * Backend (to confirm): POST /enquiries { listing_id, message } -> the created enquiry
 */
export async function createEnquiry({ listingId, message }) {
  if (!USE_MOCK) return apiRequest('/enquiries', { method: 'POST', body: { listing_id: listingId, message } })

  await delay()
  const listing = MOCK_LISTINGS.find((item) => item.id === listingId)
  if (!listing) throw new Error('This listing no longer exists.')
  if (listing.status !== 'available') throw new Error('This item is no longer available.')

  const list = loadMock()
  if (list.some((item) => item.listingId === listingId && ACTIVE.includes(item.status))) {
    throw new Error('You already have an active enquiry for this item.')
  }

  const now = new Date().toISOString()
  const created = {
    id: `enq-${Date.now()}`,
    listingId,
    listing: {
      id: listing.id,
      title: listing.title,
      price: listing.price,
      size: listing.size,
      imageUrl: listing.imageUrl,
      sellerName: listing.sellerName,
    },
    message,
    status: 'pending',
    sellerNote: null,
    createdAt: now,
    updatedAt: now,
  }
  saveMock([created, ...list])
  return created
}

/**
 * Buyer cancels a pending enquiry.
 * Backend (to confirm): PATCH /enquiries/{id} { status: "cancelled" }
 */
export async function cancelEnquiry(id) {
  if (!USE_MOCK) return apiRequest(`/enquiries/${id}`, { method: 'PATCH', body: { status: 'cancelled' } })

  await delay()
  const list = loadMock()
  const target = list.find((item) => item.id === id)
  if (!target) throw new Error('Enquiry not found.')
  if (target.status !== 'pending') throw new Error('Only pending enquiries can be cancelled.')

  const updated = { ...target, status: 'cancelled', updatedAt: new Date().toISOString() }
  saveMock(list.map((item) => (item.id === id ? updated : item)))
  return updated
}
