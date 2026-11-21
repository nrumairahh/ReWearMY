import { MOCK_LISTINGS } from '@/data/mock/listings'
import { USE_MOCK, apiRequest } from './apiClient'

const delay = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms))

/** 'Tops' -> ['Tops'], ['Tops','Dresses'] -> same, undefined -> [] */
const toArray = (value) => (Array.isArray(value) ? value : value ? [value] : [])

/**
 * Get listings, optionally filtered.
 *
 * params: {
 *   search,                       text matched against title, brand and category
 *   category, size, condition,    a string or an array of strings (any match)
 *   minPrice, maxPrice,           numbers in RM
 *   sort,                         'newest' | 'price_asc' | 'price_desc'
 *   ids,                          array of listing ids (used for the saved-items list)
 *   limit
 * }
 *
 * Backend contract (to confirm with the backend developer):
 *   GET /listings?search=&category=Tops,Dresses&size=M,L&condition=good,like_new
 *                &min_price=&max_price=&sort=&limit=&ids=lst-001,lst-002
 * Multi-value filters are comma-separated. Returns an array of listings shaped
 * like src/data/mock/listings.js.
 */
export async function getListings(params = {}) {
  if (!USE_MOCK) {
    const { minPrice, maxPrice, category, size, condition, ids, ...rest } = params
    return apiRequest('/listings', {
      params: {
        ...rest,
        ids: toArray(ids).join(','),
        category: toArray(category).join(','),
        size: toArray(size).join(','),
        condition: toArray(condition).join(','),
        min_price: minPrice,
        max_price: maxPrice,
      },
    })
  }

  await delay()
  const { search, minPrice, maxPrice, sort, limit } = params
  const categories = toArray(params.category)
  const sizes = toArray(params.size)
  const conditions = toArray(params.condition)
  const ids = toArray(params.ids)
  const term = search?.trim().toLowerCase()

  let results = MOCK_LISTINGS.filter((item) => {
    if (params.ids !== undefined && !ids.includes(item.id)) return false
    if (term && !`${item.title} ${item.brand} ${item.category}`.toLowerCase().includes(term)) return false
    if (categories.length && !categories.includes(item.category)) return false
    if (sizes.length && !sizes.includes(item.size)) return false
    if (conditions.length && !conditions.includes(item.condition)) return false
    if (minPrice !== undefined && minPrice !== '' && item.price < Number(minPrice)) return false
    if (maxPrice !== undefined && maxPrice !== '' && item.price > Number(maxPrice)) return false
    return true
  })

  const sorters = {
    price_asc: (a, b) => a.price - b.price,
    price_desc: (a, b) => b.price - a.price,
    newest: (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
  }
  results = [...results].sort(sorters[sort] ?? sorters.newest)
  return limit ? results.slice(0, Number(limit)) : results
}

/** Get one listing, or null when it does not exist. Backend: GET /listings/{id} */
export async function getListingById(id) {
  if (!USE_MOCK) return apiRequest(`/listings/${id}`)
  await delay()
  return MOCK_LISTINGS.find((item) => item.id === id) ?? null
}
