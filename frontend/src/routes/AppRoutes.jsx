import { Route, Routes } from 'react-router-dom'
import { AccountLayout, PublicLayout } from '@/components/layout'
import AccountLayoutPreview from '@/pages/dev/AccountLayoutPreview'
import DesignSystemPage from '@/pages/dev/DesignSystemPage'
import AuthPage from '@/pages/AuthPage'
import DashboardPage from '@/pages/DashboardPage'
import EnquiriesPage from '@/pages/EnquiriesPage'
import LandingPage from '@/pages/LandingPage'
import MarketplacePage from '@/pages/MarketplacePage'
import NotFoundPage from '@/pages/NotFoundPage'
import ProductDetailsPage from '@/pages/ProductDetailsPage'
import ProtectedRoute from './ProtectedRoute'

/**
 * All routes in one file. Teammates: add your routes here, one line each, inside
 * the layout that fits (and keep NGO/admin routes behind their own guards).
 *
 *   PublicLayout  -> navbar + footer      (Landing, Auth, Marketplace, Product Details)
 *   AccountLayout -> sidebar              (Dashboard, Enquiries; login required)
 */
export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<LandingPage />} />
        <Route path="login" element={<AuthPage mode="login" />} />
        <Route path="register" element={<AuthPage mode="register" />} />
        <Route path="marketplace" element={<MarketplacePage />} />
        <Route path="marketplace/:id" element={<ProductDetailsPage />} />
        {import.meta.env.DEV && <Route path="dev/design-system" element={<DesignSystemPage />} />}
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<AccountLayout />}>
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="enquiries" element={<EnquiriesPage />} />
        </Route>
      </Route>

      {/* Preview of the account layout without logging in (dev only) */}
      {import.meta.env.DEV && (
        <Route element={<AccountLayout />}>
          <Route path="dev/account-layout" element={<AccountLayoutPreview />} />
        </Route>
      )}
    </Routes>
  )
}
