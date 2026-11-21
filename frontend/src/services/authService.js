import { isSupabaseConfigured, supabase } from '@/lib/supabaseClient'

const NOT_CONFIGURED =
  'Sign-in is not set up yet. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file.'

function requireClient() {
  if (!isSupabaseConfigured || !supabase) throw new Error(NOT_CONFIGURED)
  return supabase
}

/** Log in with email + password. Throws an Error with a readable message on failure. */
export async function signInWithEmail({ email, password }) {
  const { data, error } = await requireClient().auth.signInWithPassword({ email, password })
  if (error) throw new Error(error.message)
  return data
}

/**
 * Register an individual user (buyer / seller / donor). NGOs are onboarded by an admin.
 * Returns { session }; session is null when Supabase requires email confirmation first.
 */
export async function signUpWithEmail({ fullName, email, password }) {
  const { data, error } = await requireClient().auth.signUp({
    email,
    password,
    options: { data: { full_name: fullName, role: 'individual' } },
  })
  if (error) throw new Error(error.message)
  return data
}

/** Send a password-reset email. */
export async function sendPasswordReset(email) {
  const { error } = await requireClient().auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/login`,
  })
  if (error) throw new Error(error.message)
}
