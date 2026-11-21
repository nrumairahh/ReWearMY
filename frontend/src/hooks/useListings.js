import { useEffect, useState } from 'react'
import { getListings } from '@/services/listingService'

/**
 * Load listings and track loading/error state.
 *   const { listings, loading, error } = useListings({ limit: 4 })
 * Re-fetches when the params change. Pass a stable object or primitive values.
 */
export function useListings(params = {}) {
  const key = JSON.stringify(params)
  // `loadedKey` records which params the stored result belongs to, so
  // `loading` can be derived instead of set inside the effect.
  const [result, setResult] = useState({ loadedKey: null, listings: [], error: null })

  useEffect(() => {
    let cancelled = false
    getListings(JSON.parse(key))
      .then((listings) => !cancelled && setResult({ loadedKey: key, listings, error: null }))
      .catch((error) => !cancelled && setResult({ loadedKey: key, listings: [], error }))
    return () => {
      cancelled = true
    }
  }, [key])

  return {
    listings: result.listings,
    error: result.error,
    loading: result.loadedKey !== key,
  }
}
