import { useEffect, useState } from 'react'
import { getListingById } from '@/services/listingService'

/**
 * Load one listing by id.
 *   const { listing, loading, error } = useListing(id)
 * `listing` is null (with loading=false) when it does not exist.
 */
export function useListing(id) {
  const [result, setResult] = useState({ loadedId: null, listing: null, error: null })

  useEffect(() => {
    let cancelled = false
    getListingById(id)
      .then((listing) => !cancelled && setResult({ loadedId: id, listing, error: null }))
      .catch((error) => !cancelled && setResult({ loadedId: id, listing: null, error }))
    return () => {
      cancelled = true
    }
  }, [id])

  return { listing: result.listing, error: result.error, loading: result.loadedId !== id }
}
