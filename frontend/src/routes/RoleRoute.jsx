import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { hasRole } from '@/utils/roles'

/** Wrap routes that only one account type may open (NGO or admin). Others go to the dashboard. */
export default function RoleRoute({ role }) {
  const { user } = useAuth()
  return hasRole(user, role) ? <Outlet /> : <Navigate to="/dashboard" replace />
}
