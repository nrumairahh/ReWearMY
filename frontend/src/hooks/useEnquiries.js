import { useEffect, useState } from 'react'
import { getMyEnquiries } from '@/services/enquiryService'

/**
 * Load the signed-in buyer's enquiries.
 *   const { enquiries, loading, error, refresh } = useEnquiries(isAuthenticated)
 * Pass `false` to skip loading (e.g. signed out). Call refresh() after a change.
 */
export function useEnquiries(enabled = true) {
  const [version, setVersion] = useState(0)
  const [result, setResult] = useState({ loadedVersion: -1, enquiries: [], error: null })

  useEffect(() => {
    if (!enabled) return undefined
    let cancelled = false
    getMyEnquiries()
      .then((enquiries) => !cancelled && setResult({ loadedVersion: version, enquiries, error: null }))
      .catch((error) => !cancelled && setResult({ loadedVersion: version, enquiries: [], error }))
    return () => {
      cancelled = true
    }
  }, [enabled, version])

  return {
    enquiries: enabled ? result.enquiries : [],
    error: enabled ? result.error : null,
    loading: enabled && result.loadedVersion !== version,
    refresh: () => setVersion((current) => current + 1),
  }
}
