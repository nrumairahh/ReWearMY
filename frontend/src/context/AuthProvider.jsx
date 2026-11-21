import { useEffect, useMemo, useState } from 'react'
import { isSupabaseConfigured, supabase } from '@/lib/supabaseClient'
import { AuthContext } from './authContext'

// Dev-only demo account so signed-in pages can be tried before Supabase is set up.
// Only active in `npm run dev` AND when Supabase keys are missing. Never in a production build.
const DEMO_ENABLED = import.meta.env.DEV && !isSupabaseConfigured
const DEMO_KEY = 'rewearmy:demo-user'
const DEMO_USER = {
  id: 'demo-user',
  email: 'demo@rewearmy.local',
  user_metadata: { full_name: 'Demo Buyer', role: 'individual' },
}

function readDemoFlag() {
  if (!DEMO_ENABLED) return false
  try {
    return localStorage.getItem(DEMO_KEY) === '1'
  } catch {
    return false
  }
}

/**
 * Keeps the Supabase session in React state so any component can call useAuth().
 * Exposes { session, user, loading, isAuthenticated, signOut, demoAvailable, signInDemo }.
 */
export default function AuthProvider({ children }) {
  const [session, setSession] = useState(null)
  const [demoActive, setDemoActive] = useState(readDemoFlag)
  // Only wait for a session lookup if Supabase is actually configured.
  const [loading, setLoading] = useState(isSupabaseConfigured)

  useEffect(() => {
    if (!supabase) return undefined

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setLoading(false)
    })

    const { data } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession)
    })
    return () => data.subscription.unsubscribe()
  }, [])

  const value = useMemo(() => {
    const user = session?.user ?? (demoActive ? DEMO_USER : null)
    return {
      session,
      user,
      loading,
      isAuthenticated: Boolean(user),
      demoAvailable: DEMO_ENABLED,
      signInDemo: () => {
        try {
          localStorage.setItem(DEMO_KEY, '1')
        } catch {
          // Ignore: demo login lasts for this page view only.
        }
        setDemoActive(true)
      },
      signOut: async () => {
        if (demoActive) {
          try {
            localStorage.removeItem(DEMO_KEY)
          } catch {
            // Ignore.
          }
          setDemoActive(false)
        }
        if (supabase) await supabase.auth.signOut()
      },
    }
  }, [session, loading, demoActive])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
