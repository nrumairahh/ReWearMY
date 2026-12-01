import { MOCK_ITEMS, MOCK_SELLER_ENQUIRIES } from '@/data/mock/clothing'
import { MOCK_NGO_PROFILES, MOCK_NGO_REQUESTS } from '@/data/mock/ngo'

// ---- Shared mock storage ----------------------------------------------------
// One store for seller, donor, NGO and admin mock data, so a reservation made by a
// donor shows up for the NGO. Kept in localStorage so it survives a refresh; falls
// back to memory if storage is blocked.
const STORAGE_KEY = 'rewearmy:mock-clothing'
let memory = null

export const clone = (value) => JSON.parse(JSON.stringify(value))

export const delay = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms))

const SEED = () => ({
  items: clone(MOCK_ITEMS),
  enquiries: clone(MOCK_SELLER_ENQUIRIES),
  ngoRequests: clone(MOCK_NGO_REQUESTS),
  ngoProfiles: clone(MOCK_NGO_PROFILES),
})

export function loadMock() {
  if (memory) return memory
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) memory = JSON.parse(raw)
  } catch {
    // ignore, fall through to the seed data
  }
  memory ??= SEED()
  // Data saved before NGO profiles existed gets them added on first load.
  memory.ngoProfiles ??= clone(MOCK_NGO_PROFILES)
  memory.ngoRequests ??= clone(MOCK_NGO_REQUESTS)
  syncRequestTotals(memory)
  return memory
}

export function saveMock() {
  syncRequestTotals(memory)
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(memory))
  } catch {
    // Ignore: kept in memory for this page view.
  }
}

/**
 * Recompute every request's totals from its lines and donations, so the available
 * quantity is always the same no matter which screen made the last change.
 *   remaining = needed - accepted - still-open reservations
 * Rejected pieces are not counted, so they go back to what the NGO still needs.
 */
export function syncRequestTotals(store) {
  const donations = store.items.flatMap((item) => item.donations)
  for (const request of store.ngoRequests) {
    const profile = store.ngoProfiles.find((entry) => entry.id === request.ngoId)
    const own = donations.filter((donation) => donation.requestId === request.id)
    const sum = (list) => list.reduce((total, value) => total + value, 0)

    const quantityNeeded = sum(request.lines.map((line) => line.quantity))
    const quantityAccepted = sum(own.map((donation) => donation.receipt?.acceptedQty ?? 0))
    const quantityRejected = sum(own.map((donation) => donation.receipt?.rejectedQty ?? 0))
    const quantityReserved = sum(
      own.filter((donation) => ['reserved', 'delivered'].includes(donation.status)).map((donation) => donation.quantity),
    )

    request.ngoName = profile?.name ?? request.ngoName ?? 'Unknown NGO'
    request.location = profile?.location ?? request.location ?? ''
    request.categories = [...new Set(request.lines.map((line) => line.clothingType))]
    request.quantityNeeded = quantityNeeded
    request.quantityAccepted = quantityAccepted
    request.quantityRejected = quantityRejected
    request.quantityReserved = quantityReserved
    request.quantityRemaining = Math.max(0, quantityNeeded - quantityAccepted - quantityReserved)
  }
}
