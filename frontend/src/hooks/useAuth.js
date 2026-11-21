import { useContext } from 'react'
import { AuthContext } from '@/context/authContext'

/** const { user, isAuthenticated, loading, signOut } = useAuth() */
export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside <AuthProvider>')
  return context
}
