import { CONFIDENCE_THRESHOLD, GRADE_BANDS, RESALE_GRADES } from '@/config/grading'
import { USE_MOCK, apiRequest } from './apiClient'
import { clone, delay, loadMock, saveMock } from './mockStore'

/** Mock stand-in for the AI service's raw output. Replaced by the real service in live mode. */
const MOCK_AI_OUTPUT = { defects: { holes: 1, spots: 2 }, confidence: 0.62 }
const MOCK_AI_DELAY_MS = 2000

// ---- Helpers ----------------------------------------------------------------

/** Turn the AI's raw defect counts into a grade and a review status. */
export function applyGradingRules({ defects, confidence }) {
  const total = (defects?.holes ?? 0) + (defects?.spots ?? 0)
  const band = GRADE_BANDS.find((item) => total <= item.maxDefects)
  return {
    proposedGrade: band.grade,
    defects,
    confidence,
    reviewStatus: confidence < CONFIDENCE_THRESHOLD ? 'manual_review' : 'auto',
  }
}

/** Quantity of an item already promised to a listing or a donation. */
export function committedQty(item) {
  const listed = item.listing && ['active', 'sold'].includes(item.listing.status) ? item.listing.quantity : 0
  const donated = item.donations
    .filter((donation) => donation.status !== 'cancelled')
    .reduce((sum, donation) => sum + donation.quantity, 0)
  return listed + donated
}

export function availableQty(item) {
  return item.quantity - committedQty(item)
}

/** A resale listing needs a finished, auto-accepted assessment with a resellable grade. */
export function canPublishResale(item) {
  const { assessment } = item
  return (
    assessment?.status === 'completed' &&
    assessment.reviewStatus === 'auto' &&
    RESALE_GRADES.includes(assessment.proposedGrade)
  )
}

function findItem(store, itemId) {
  const item = store.items.find((entry) => entry.id === itemId)
  if (!item) throw new Error('This item no longer exists.')
  return item
}

function requireAvailable(item, quantity) {
  if (!Number.isInteger(quantity) || quantity < 1) throw new Error('Enter a quantity of at least 1.')
  const available = availableQty(item)
  if (quantity > available) {
    throw new Error(
      available === 0
        ? 'Every piece of this item is already listed or reserved.'
        : `Only ${available} piece${available === 1 ? '' : 's'} of this item ${available === 1 ? 'is' : 'are'} still available.`,
    )
  }
}

// ---- Items and assessment ---------------------------------------------------

/** The signed-in seller's items. Backend: GET /items/me */
export async function getMyItems() {
  if (!USE_MOCK) return apiRequest('/items/me')
  await delay()
  return clone(loadMock().items)
}

/** One item. Backend: GET /items/{id} */
export async function getItem(itemId) {
  if (!USE_MOCK) return apiRequest(`/items/${itemId}`)
  await delay()
  return clone(findItem(loadMock(), itemId))
}

/** Create the item record from the capture form. Backend: POST /items */
export async function createItem(details) {
  if (!USE_MOCK) return apiRequest('/items', { method: 'POST', body: details })
  await delay()
  const store = loadMock()
  const item = {
    id: `itm-${Date.now()}`,
    ...details,
    quantity: Number(details.quantity),
    photos: { front: null, back: null, closeup: null },
    assessment: null,
    path: null,
    listing: null,
    donations: [],
    createdAt: new Date().toISOString(),
  }
  store.items = [item, ...store.items]
  saveMock()
  return clone(item)
}

/**
 * Attach the three required photos and start the AI assessment.
 * photos: { front, back, closeup } as File objects (or URLs in mock mode).
 * Backend: POST /items/{id}/photos (multipart), then the backend calls Person 3's service.
 */
export async function uploadItemPhotos(itemId, photos) {
  if (!USE_MOCK) {
    const body = new FormData()
    Object.entries(photos).forEach(([view, file]) => body.append(view, file))
    return apiRequest(`/items/${itemId}/photos`, { method: 'POST', body })
  }
  await delay(400)
  const store = loadMock()
  const item = findItem(store, itemId)
  item.photos = {
    front: photos.front instanceof File ? URL.createObjectURL(photos.front) : photos.front,
    back: photos.back instanceof File ? URL.createObjectURL(photos.back) : photos.back,
    closeup: photos.closeup instanceof File ? URL.createObjectURL(photos.closeup) : photos.closeup,
  }
  item.assessment = { status: 'pending', requestedAt: new Date().toISOString() }
  saveMock()
  return clone(item)
}

/**
 * The assessment for an item. Shows "pending" until the AI service finishes.
 * Backend: GET /items/{id}/assessment -> { status, proposedGrade, defects, confidence, reviewStatus, generatedAt }
 */
export async function getAssessment(itemId) {
  if (!USE_MOCK) return apiRequest(`/items/${itemId}/assessment`)
  await delay()
  const store = loadMock()
  const item = findItem(store, itemId)
  if (item.assessment?.status === 'pending') {
    const waited = Date.now() - new Date(item.assessment.requestedAt).getTime()
    if (waited >= MOCK_AI_DELAY_MS) {
      item.assessment = {
        status: 'completed',
        ...applyGradingRules(MOCK_AI_OUTPUT),
        generatedAt: new Date().toISOString(),
      }
      saveMock()
    }
  }
  return clone(item.assessment ?? { status: 'none' })
}

/** Record the seller's chosen path: resell, regive or repair. Backend: PUT /items/{id}/path */
export async function choosePath(itemId, path) {
  if (!USE_MOCK) return apiRequest(`/items/${itemId}/path`, { method: 'PUT', body: { path } })
  await delay()
  const store = loadMock()
  findItem(store, itemId).path = path
  saveMock()
  return clone(findItem(store, itemId))
}

// ---- Resale listings --------------------------------------------------------

/** The seller's resale listings (items with a listing). Backend: GET /listings/me */
export async function getMyListings() {
  if (!USE_MOCK) return apiRequest('/listings/me')
  await delay()
  return clone(loadMock().items.filter((item) => item.listing))
}

/**
 * Publish a resale listing. Blocked when the assessment is not finished, is in
 * Manual Review, or the grade is not resellable, and when the quantity is already committed.
 * Backend: POST /items/{id}/listing { title, description, price, quantity }
 */
export async function createListing(itemId, { title, description, price, quantity }) {
  if (!USE_MOCK) {
    return apiRequest(`/items/${itemId}/listing`, { method: 'POST', body: { title, description, price, quantity } })
  }
  await delay()
  const store = loadMock()
  const item = findItem(store, itemId)
  if (item.listing?.status === 'active') throw new Error('This item already has an active listing.')
  if (!canPublishResale(item)) throw new Error('This item can’t be sold on ReSell. Check the assessment or choose another path.')
  requireAvailable(item, Number(quantity))
  item.listing = {
    id: `lst-${Date.now()}`,
    title,
    description,
    price: Number(price),
    quantity: Number(quantity),
    status: 'active',
    createdAt: new Date().toISOString(),
  }
  item.path = 'resell'
  saveMock()
  return clone(item)
}

/** Edit an active listing. Backend: PATCH /listings/{id} */
export async function updateListing(itemId, patch) {
  if (!USE_MOCK) return apiRequest(`/items/${itemId}/listing`, { method: 'PATCH', body: patch })
  await delay()
  const store = loadMock()
  const item = findItem(store, itemId)
  if (item.listing?.status !== 'active') throw new Error('Only active listings can be edited.')
  if (patch.quantity !== undefined) {
    const others = committedQty(item) - item.listing.quantity
    if (Number(patch.quantity) + others > item.quantity) throw new Error('That quantity is already committed elsewhere.')
  }
  item.listing = { ...item.listing, ...patch, price: Number(patch.price ?? item.listing.price) }
  saveMock()
  return clone(item)
}

/** Withdraw or mark sold. Backend: PATCH /items/{id}/listing { status } */
export async function setListingStatus(itemId, status) {
  if (!USE_MOCK) return apiRequest(`/items/${itemId}/listing`, { method: 'PATCH', body: { status } })
  await delay()
  const store = loadMock()
  const item = findItem(store, itemId)
  if (!item.listing) throw new Error('This item has no listing.')
  item.listing.status = status
  saveMock()
  return clone(item)
}

// ---- Donations --------------------------------------------------------------

/** NGO requests that accept this item (category match and still open). Backend: GET /items/{id}/ngo-matches */
export async function getEligibleNgoRequests(itemId) {
  if (!USE_MOCK) return apiRequest(`/items/${itemId}/ngo-matches`)
  await delay()
  const store = loadMock()
  const item = findItem(store, itemId)
  return clone(store.ngoRequests.filter((request) => request.status === 'open' && request.categories.includes(item.category) && request.quantityRemaining > 0))
}

/**
 * Reserve some pieces of an item for an NGO request. Takes from the request's remaining quantity.
 * Backend: POST /items/{id}/donations { request_id, quantity }
 */
export async function reserveDonation(itemId, requestId, quantity) {
  if (!USE_MOCK) return apiRequest(`/items/${itemId}/donations`, { method: 'POST', body: { request_id: requestId, quantity } })
  await delay()
  const store = loadMock()
  const item = findItem(store, itemId)
  const request = store.ngoRequests.find((entry) => entry.id === requestId)
  if (!request || request.status !== 'open') throw new Error('This NGO request is not taking donations right now.')
  requireAvailable(item, Number(quantity))
  if (Number(quantity) > request.quantityRemaining) throw new Error('The NGO no longer needs that many pieces.')
  item.donations.push({
    id: `don-${Date.now()}`,
    requestId,
    ngoName: request.ngoName,
    quantity: Number(quantity),
    status: 'reserved',
    createdAt: new Date().toISOString(),
  })
  item.path = 'regive'
  saveMock()
  return clone(item)
}

/** Every donation the seller has made, for the tracking page. Backend: GET /donations/me */
export async function getMyDonations() {
  if (!USE_MOCK) return apiRequest('/donations/me')
  await delay()
  return loadMock()
    .items.flatMap((item) => item.donations.map((donation) => ({ ...clone(donation), itemId: item.id, itemTitle: item.title })))
    .sort((a, b) => new Date(b.createdAt ?? 0) - new Date(a.createdAt ?? 0))
}

/** Move a donation along: reserved -> delivered -> received, or cancelled. Backend: PATCH /donations/{id} */
export async function updateDonationStatus(itemId, donationId, status) {
  if (!USE_MOCK) return apiRequest(`/donations/${donationId}`, { method: 'PATCH', body: { status } })
  await delay()
  const store = loadMock()
  const item = findItem(store, itemId)
  const donation = item.donations.find((entry) => entry.id === donationId)
  if (!donation) throw new Error('This donation no longer exists.')
  if (donation.status !== 'reserved' && status === 'cancelled') throw new Error('Only reservations that haven’t been delivered can be cancelled.')
  donation.status = status
  saveMock()
  return clone(item)
}

// ---- Seller enquiries -------------------------------------------------------

/** Buyer enquiries on this seller's listings, newest first. Backend: GET /seller/enquiries */
export async function getSellerEnquiries() {
  if (!USE_MOCK) return apiRequest('/seller/enquiries')
  await delay()
  return clone(loadMock().enquiries).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
}

/** Accept or decline a buyer enquiry, with an optional note. Backend: PATCH /seller/enquiries/{id} */
export async function respondToEnquiry(enquiryId, { status, sellerNote }) {
  if (!USE_MOCK) return apiRequest(`/seller/enquiries/${enquiryId}`, { method: 'PATCH', body: { status, seller_note: sellerNote } })
  await delay()
  const store = loadMock()
  const enquiry = store.enquiries.find((entry) => entry.id === enquiryId)
  if (!enquiry) throw new Error('This enquiry no longer exists.')
  if (enquiry.status !== 'pending') throw new Error('You’ve already responded to this enquiry.')
  enquiry.status = status
  enquiry.sellerNote = sellerNote?.trim() || null
  saveMock()
  return clone(enquiry)
}
