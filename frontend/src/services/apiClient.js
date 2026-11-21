import { supabase } from '@/lib/supabaseClient'

const API_URL = (import.meta.env.VITE_API_URL ?? 'http://localhost:8000').replace(/\/$/, '')

/** True when pages should use sample data from src/data/mock instead of the backend. */
export const USE_MOCK = import.meta.env.VITE_USE_MOCK !== 'false'

/** Error thrown for any non-2xx response. `status` is the HTTP code. */
export class ApiError extends Error {
  constructor(message, status, details) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.details = details
  }
}

async function authHeader() {
  if (!supabase) return {}
  const { data } = await supabase.auth.getSession()
  const token = data.session?.access_token
  return token ? { Authorization: `Bearer ${token}` } : {}
}

/**
 * fetch wrapper for the FastAPI backend. Adds the Supabase access token so the
 * backend can verify who is calling.
 *   const data = await apiRequest('/listings', { params: { search: 'dress' } })
 *   await apiRequest('/enquiries', { method: 'POST', body: { listing_id } })
 */
export async function apiRequest(path, { method = 'GET', params, body, headers } = {}) {
  const url = new URL(`${API_URL}${path}`)
  Object.entries(params ?? {}).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') url.searchParams.set(key, value)
  })

  const response = await fetch(url, {
    method,
    headers: {
      Accept: 'application/json',
      ...(body ? { 'Content-Type': 'application/json' } : {}),
      ...(await authHeader()),
      ...headers,
    },
    body: body ? JSON.stringify(body) : undefined,
  })

  if (!response.ok) {
    let details
    try {
      details = await response.json()
    } catch {
      details = undefined
    }
    throw new ApiError(details?.detail ?? `Request failed (${response.status})`, response.status, details)
  }
  return response.status === 204 ? null : response.json()
}
