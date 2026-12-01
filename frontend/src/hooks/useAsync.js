import { useEffect, useState } from 'react'

/**
 * Run a loader on mount (and whenever deps change) and keep its result.
 *   const { data, loading, error, reload } = useAsync(() => getMyItems(), [])
 * Call reload() after a change to fetch again.
 */
export function useAsync(load, deps = []) {
  const [version, setVersion] = useState(0)
  const [state, setState] = useState({ data: null, error: null, loading: true })

  useEffect(() => {
    let cancelled = false
    setState((current) => ({ ...current, loading: true, error: null }))
    load()
      .then((data) => !cancelled && setState({ data, error: null, loading: false }))
      .catch((error) => !cancelled && setState({ data: null, error, loading: false }))
    return () => {
      cancelled = true
    }
    // The caller controls when the loader reruns through deps.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [version, ...deps])

  return { ...state, reload: () => setVersion((current) => current + 1) }
}
