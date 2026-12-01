import { USE_MOCK } from '@/services/apiClient'

/**
 * Whether the signed-in user may open a role's pages (ngo, admin).
 * The backend enforces this on every request. This only decides what the UI shows.
 * The dev demo account has no role, so in `npm run dev` with mock data it may open them to try the screens.
 */
export function hasRole(user, role) {
  if (!user) return false
  if (user.user_metadata?.role === role) return true
  return import.meta.env.DEV && USE_MOCK
}
