import { PRIORITY_CONFIG } from '@/config/ngo'
import { CONDITION_CONFIG } from '@/config/condition'
import { CATEGORIES, SIZES } from '@/config/listings'
import { ApiError, USE_MOCK, apiRequest } from './apiClient'
import { clone, delay, loadMock, saveMock } from './mockStore'

/**
 * NGO-side service: the signed-in organisation's profile, its clothing requests and the
 * donations that reserve against them. Every call only touches the current NGO's records.
 */

// Mock stand-in for "who is signed in". The live backend reads the NGO from the access token.
const MOCK_CURRENT_NGO_ID = 'ngo-001'

const PUBLISH_BLOCKED = 'Your organisation needs to be verified before you can publish requests. You can save a draft meanwhile.'

function ownProfile(store) {
  const profile = store.ngoProfiles.find((entry) => entry.id === MOCK_CURRENT_NGO_ID)
  if (!profile) throw new ApiError('No NGO profile found for this account.', 404)
  return profile
}

function ownRequest(store, requestId) {
  const request = store.ngoRequests.find((entry) => entry.id === requestId && entry.ngoId === MOCK_CURRENT_NGO_ID)
  // Same message for "not yours" and "missing", so one NGO can't tell whether another has a request.
  if (!request) throw new ApiError('This request could not be found.', 404)
  return request
}

/** Donations on this NGO's requests, paired with the item they came from. */
function ownDonations(store) {
  const requestIds = new Set(store.ngoRequests.filter((request) => request.ngoId === MOCK_CURRENT_NGO_ID).map((request) => request.id))
  return store.items.flatMap((item) =>
    item.donations
      .filter((donation) => requestIds.has(donation.requestId))
      .map((donation) => ({ ...clone(donation), itemId: item.id, itemTitle: item.title, category: item.category, size: item.size, declaredCondition: item.declaredCondition })),
  )
}

function validateRequest({ title, deadline, priority, lines }) {
  if (!title?.trim()) throw new ApiError('Give the request a title.', 422)
  if (!deadline) throw new ApiError('Choose a deadline.', 422)
  if (!PRIORITY_CONFIG[priority]) throw new ApiError('Choose a priority.', 422)
  if (!lines?.length) throw new ApiError('Add at least one clothing line.', 422)
  lines.forEach((line) => {
    if (!CATEGORIES.includes(line.clothingType)) throw new ApiError('Choose a clothing type for every line.', 422)
    if (!SIZES.includes(line.size)) throw new ApiError('Choose a size for every line.', 422)
    if (!CONDITION_CONFIG[line.condition]) throw new ApiError('Choose a condition for every line.', 422)
    if (!(Number.isInteger(Number(line.quantity)) && Number(line.quantity) >= 1)) {
      throw new ApiError('Every line needs a quantity of at least 1.', 422)
    }
  })
}

const normaliseLines = (lines) =>
  lines.map((line, index) => ({
    id: line.id ?? `ln-${Date.now()}-${index}`,
    clothingType: line.clothingType,
    size: line.size,
    condition: line.condition,
    quantity: Number(line.quantity),
  }))

// ---- Profile ----------------------------------------------------------------

/** The signed-in organisation's profile, including its verification status. Backend: GET /ngo/me */
export async function getMyNgo() {
  if (!USE_MOCK) return apiRequest('/ngo/me')
  await delay()
  return clone(ownProfile(loadMock()))
}

/** Edit organisation details. Verification status can't be changed here. Backend: PATCH /ngo/me */
export async function saveMyNgo({ name, location, registrationNo, contactName, contactEmail, description }) {
  if (!USE_MOCK) return apiRequest('/ngo/me', { method: 'PATCH', body: { name, location, registrationNo, contactName, contactEmail, description } })
  await delay()
  const store = loadMock()
  const profile = ownProfile(store)
  if (!name?.trim()) throw new ApiError('Enter the organisation name.', 422)
  Object.assign(profile, {
    name: name.trim(),
    location: location?.trim() ?? '',
    registrationNo: registrationNo?.trim() ?? '',
    contactName: contactName?.trim() ?? '',
    contactEmail: contactEmail?.trim() ?? '',
    description: description?.trim() ?? '',
    // Sending the details (again) for review moves an unverified or rejected organisation to pending.
    verificationStatus: ['unverified', 'rejected'].includes(profile.verificationStatus) ? 'pending' : profile.verificationStatus,
    submittedAt: profile.submittedAt ?? new Date().toISOString(),
  })
  saveMock()
  return clone(profile)
}

// ---- Dashboard --------------------------------------------------------------

/** Totals for the dashboard. Backend: GET /ngo/dashboard */
export async function getNgoDashboard() {
  if (!USE_MOCK) return apiRequest('/ngo/dashboard')
  await delay()
  const store = loadMock()
  const requests = store.ngoRequests.filter((request) => request.ngoId === MOCK_CURRENT_NGO_ID)
  const donations = ownDonations(store)
  const sum = (list, key) => list.reduce((total, entry) => total + entry[key], 0)
  const needed = sum(requests.filter((request) => request.status !== 'draft'), 'quantityNeeded')
  const accepted = sum(requests, 'quantityAccepted')
  return {
    openRequests: requests.filter((request) => request.status === 'open').length,
    draftRequests: requests.filter((request) => request.status === 'draft').length,
    piecesNeeded: needed,
    piecesReserved: sum(requests, 'quantityReserved'),
    piecesAccepted: accepted,
    piecesRejected: sum(requests, 'quantityRejected'),
    fulfilmentPct: needed === 0 ? 0 : Math.round((accepted / needed) * 100),
    pendingReceipts: donations.filter((donation) => ['reserved', 'delivered'].includes(donation.status)).length,
    recentDonations: donations.slice(0, 5),
  }
}

// ---- Requests ---------------------------------------------------------------

/** This NGO's requests, newest first. Backend: GET /ngo/requests */
export async function getMyRequests() {
  if (!USE_MOCK) return apiRequest('/ngo/requests')
  await delay()
  return clone(loadMock().ngoRequests.filter((request) => request.ngoId === MOCK_CURRENT_NGO_ID)).sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
  )
}

/** One request, only if it belongs to this NGO. Backend: GET /ngo/requests/{id} */
export async function getRequest(requestId) {
  if (!USE_MOCK) return apiRequest(`/ngo/requests/${requestId}`)
  await delay()
  return clone(ownRequest(loadMock(), requestId))
}

/**
 * Create or edit a request. Saves as a draft unless publish is true; publishing needs a verified NGO.
 * Backend: POST /ngo/requests, or PATCH /ngo/requests/{id} when editing.
 */
export async function saveRequest(requestId, input, { publish = false } = {}) {
  if (!USE_MOCK) {
    const path = requestId ? `/ngo/requests/${requestId}` : '/ngo/requests'
    return apiRequest(path, { method: requestId ? 'PATCH' : 'POST', body: { ...input, publish } })
  }
  await delay()
  const store = loadMock()
  const profile = ownProfile(store)
  validateRequest(input)
  const lines = normaliseLines(input.lines)
  const now = new Date().toISOString()

  if (publish && profile.verificationStatus !== 'verified') throw new ApiError(PUBLISH_BLOCKED, 403)

  if (!requestId) {
    const request = {
      id: `ngo-req-${Date.now()}`,
      ngoId: MOCK_CURRENT_NGO_ID,
      title: input.title.trim(),
      description: input.description?.trim() ?? '',
      priority: input.priority,
      deadline: input.deadline,
      status: publish ? 'open' : 'draft',
      moderationNote: null,
      lines,
      createdAt: now,
      updatedAt: now,
    }
    store.ngoRequests.push(request)
    saveMock()
    return clone(request)
  }

  const request = ownRequest(store, requestId)
  if (request.status === 'closed') throw new ApiError('Closed requests can’t be edited. Create a new request instead.', 409)
  if (request.suspended) {
    throw new ApiError('This request is suspended by the admin and can’t be edited.', 403)
  }
  // Lowering a line below what's already accepted or reserved would make the numbers go negative.
  const newNeeded = lines.reduce((total, line) => total + line.quantity, 0)
  if (newNeeded < request.quantityAccepted + request.quantityReserved) {
    throw new ApiError('The total can’t go below pieces already accepted or reserved.', 422)
  }
  Object.assign(request, {
    title: input.title.trim(),
    description: input.description?.trim() ?? '',
    priority: input.priority,
    deadline: input.deadline,
    lines,
    updatedAt: now,
  })
  if (publish && request.status === 'draft') request.status = 'open'
  saveMock()
  return clone(request)
}

/**
 * Open, pause or close a request. Opening needs a verified NGO and no admin suspension.
 * Closing is final. Backend: PATCH /ngo/requests/{id}/status
 */
export async function setRequestStatus(requestId, status) {
  if (!USE_MOCK) return apiRequest(`/ngo/requests/${requestId}/status`, { method: 'PATCH', body: { status } })
  await delay()
  const store = loadMock()
  const profile = ownProfile(store)
  const request = ownRequest(store, requestId)
  if (request.status === 'closed') throw new ApiError('Closed requests can’t be reopened. Create a new request instead.', 409)
  if (status === 'open') {
    if (profile.verificationStatus !== 'verified') throw new ApiError(PUBLISH_BLOCKED, 403)
    if (request.suspended) throw new ApiError('The admin has suspended this request.', 403)
  }
  if (status === 'paused' && request.status !== 'open') throw new ApiError('Only open requests can be paused.', 409)
  request.status = status
  request.updatedAt = new Date().toISOString()
  saveMock()
  return clone(request)
}

// ---- Incoming donations -----------------------------------------------------

/**
 * Reservations grouped by request, so the NGO can review each batch as a whole.
 * Backend: GET /ngo/donations
 */
export async function getIncomingBatches() {
  if (!USE_MOCK) return apiRequest('/ngo/donations')
  await delay()
  const store = loadMock()
  const donations = ownDonations(store)
  return store.ngoRequests
    .filter((request) => request.ngoId === MOCK_CURRENT_NGO_ID)
    .map((request) => ({
      requestId: request.id,
      requestTitle: request.title,
      requestStatus: request.status,
      reservations: donations.filter((donation) => donation.requestId === request.id),
    }))
    .filter((batch) => batch.reservations.length > 0)
}

/** One reservation, for the receipt form. Backend: GET /ngo/donations/{id} */
export async function getDonation(donationId) {
  if (!USE_MOCK) return apiRequest(`/ngo/donations/${donationId}`)
  await delay()
  const donation = ownDonations(loadMock()).find((entry) => entry.id === donationId)
  if (!donation) throw new ApiError('This reservation could not be found.', 404)
  return clone(donation)
}

/**
 * Record what arrived: accepted and rejected pieces, kept separate. They must add up to the reserved quantity.
 * Backend: POST /ngo/donations/{id}/receipt
 */
export async function confirmReceipt(donationId, { acceptedQty, rejectedQty, note }) {
  if (!USE_MOCK) return apiRequest(`/ngo/donations/${donationId}/receipt`, { method: 'POST', body: { accepted_qty: acceptedQty, rejected_qty: rejectedQty, note } })
  await delay()
  const store = loadMock()
  const item = store.items.find((entry) => entry.donations.some((donation) => donation.id === donationId))
  const donation = item?.donations.find((entry) => entry.id === donationId)
  const request = donation && store.ngoRequests.find((entry) => entry.id === donation.requestId)
  if (!donation || request?.ngoId !== MOCK_CURRENT_NGO_ID) throw new ApiError('This reservation could not be found.', 404)
  if (!['delivered', 'received'].includes(donation.status)) {
    throw new ApiError('Record the receipt once the donor has marked the pieces delivered.', 409)
  }
  const accepted = Number(acceptedQty)
  const rejected = Number(rejectedQty)
  if (!Number.isInteger(accepted) || !Number.isInteger(rejected) || accepted < 0 || rejected < 0) {
    throw new ApiError('Enter whole numbers of zero or more.', 422)
  }
  if (accepted + rejected !== donation.quantity) {
    throw new ApiError(`Accepted and rejected must add up to ${donation.quantity}.`, 422)
  }
  donation.receipt = { acceptedQty: accepted, rejectedQty: rejected, note: note?.trim() || null, recordedAt: new Date().toISOString() }
  donation.status = rejected === 0 ? 'accepted' : accepted === 0 ? 'rejected' : 'partially_accepted'
  saveMock()
  return clone(donation)
}
