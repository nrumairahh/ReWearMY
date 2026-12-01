import { MOCK_PLATFORM_USERS } from '@/data/mock/ngo'
import { ApiError, USE_MOCK, apiRequest } from './apiClient'
import { clone, delay, loadMock, saveMock } from './mockStore'

/**
 * Admin-side service: NGO verification, reports and basic moderation of requests.
 * The live backend must check the caller is an admin on every route here.
 */

const countBy = (list, key, values) =>
  Object.fromEntries(values.map((value) => [value, list.filter((entry) => entry[key] === value).length]))

/** NGOs to review, optionally filtered by verification status. Backend: GET /admin/ngos?status= */
export async function getNgoQueue({ status } = {}) {
  if (!USE_MOCK) return apiRequest('/admin/ngos', { params: { status } })
  await delay()
  const store = loadMock()
  return clone(store.ngoProfiles)
    .filter((profile) => !status || profile.verificationStatus === status)
    .map((profile) => ({ ...profile, requestCount: store.ngoRequests.filter((request) => request.ngoId === profile.id).length }))
}

/** One NGO with its requests, for the review panel. Backend: GET /admin/ngos/{id} */
export async function getNgoForReview(ngoId) {
  if (!USE_MOCK) return apiRequest(`/admin/ngos/${ngoId}`)
  await delay()
  const store = loadMock()
  const profile = store.ngoProfiles.find((entry) => entry.id === ngoId)
  if (!profile) throw new ApiError('This organisation could not be found.', 404)
  return clone({ ...profile, requests: store.ngoRequests.filter((request) => request.ngoId === ngoId) })
}

/**
 * Verify or reject an organisation. Rejecting or revoking pauses its open requests.
 * Backend: POST /admin/ngos/{id}/verification
 */
export async function decideVerification(ngoId, { decision, note }) {
  if (!USE_MOCK) return apiRequest(`/admin/ngos/${ngoId}/verification`, { method: 'POST', body: { decision, note } })
  await delay()
  if (!['verified', 'rejected'].includes(decision)) throw new ApiError('Choose verify or reject.', 422)
  if (decision === 'rejected' && !note?.trim()) throw new ApiError('Give the organisation a reason for rejecting it.', 422)
  const store = loadMock()
  const profile = store.ngoProfiles.find((entry) => entry.id === ngoId)
  if (!profile) throw new ApiError('This organisation could not be found.', 404)
  profile.verificationStatus = decision
  profile.verificationNote = note?.trim() || null
  profile.verifiedAt = decision === 'verified' ? new Date().toISOString() : null
  if (decision === 'rejected') {
    store.ngoRequests
      .filter((request) => request.ngoId === ngoId && request.status === 'open')
      .forEach((request) => {
        request.status = 'paused'
      })
  }
  saveMock()
  return clone(profile)
}

/** Totals across the platform. Backend: GET /admin/reports */
export async function getAdminReport() {
  if (!USE_MOCK) return apiRequest('/admin/reports')
  await delay()
  const store = loadMock()
  const donations = store.items.flatMap((item) => item.donations)
  const requests = store.ngoRequests
  const sum = (list, key) => list.reduce((total, entry) => total + (entry[key] ?? 0), 0)
  const needed = sum(requests, 'quantityNeeded')
  const accepted = sum(requests, 'quantityAccepted')
  return {
    users: MOCK_PLATFORM_USERS,
    ngosByStatus: countBy(store.ngoProfiles, 'verificationStatus', ['unverified', 'pending', 'verified', 'rejected']),
    requestsByStatus: countBy(requests, 'status', ['draft', 'open', 'paused', 'closed']),
    donationsByStatus: countBy(donations, 'status', ['reserved', 'delivered', 'accepted', 'partially_accepted', 'rejected', 'cancelled']),
    piecesNeeded: needed,
    piecesAccepted: accepted,
    piecesRejected: sum(requests, 'quantityRejected'),
    fulfilmentPct: needed === 0 ? 0 : Math.round((accepted / needed) * 100),
    flaggedRequests: requests.filter((request) => request.suspended),
  }
}

/** Requests for moderation. Backend: GET /admin/requests */
export async function getModerationRequests() {
  if (!USE_MOCK) return apiRequest('/admin/requests')
  await delay()
  const store = loadMock()
  return clone(store.ngoRequests)
}

/** Suspend a request: the NGO can't reopen or edit it until an admin restores it. Backend: POST /admin/requests/{id}/suspend */
export async function setRequestSuspended(requestId, { suspended, reason }) {
  if (!USE_MOCK) return apiRequest(`/admin/requests/${requestId}/suspend`, { method: 'POST', body: { suspended, reason } })
  await delay()
  if (suspended && !reason?.trim()) throw new ApiError('Give a reason for suspending this request.', 422)
  const store = loadMock()
  const request = store.ngoRequests.find((entry) => entry.id === requestId)
  if (!request) throw new ApiError('This request could not be found.', 404)
  request.suspended = Boolean(suspended)
  request.moderationNote = suspended ? reason.trim() : null
  if (suspended && request.status === 'open') request.status = 'paused'
  saveMock()
  return clone(request)
}
