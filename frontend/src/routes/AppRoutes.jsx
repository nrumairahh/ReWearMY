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
import NGODashboard from '@/pages/ngo/NGODashboard'
import CreateNGORequest from '@/pages/ngo/CreateNGORequest'
import ManageNGORequests from '@/pages/ngo/ManageNGORequests'
import IncomingDonations from '@/pages/ngo/IncomingDonations'
import DeliveryReceiptConfirmation from '@/pages/ngo/DeliveryReceiptConfirmation'
import NGOVerification from '@/pages/ngo/NGOVerification'
import AdminDashboard from '@/pages/ngo/AdminDashboard'
import NGOLayout from '@/components/ngo/NGOLayout'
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

        <Route element={<NGOLayout />}>
          <Route path="ngo/dashboard" element={<NGODashboard />} />
          <Route path="ngo/create-request" element={<CreateNGORequest />} />
          <Route path="ngo/manage-requests" element={<ManageNGORequests />} />
          <Route path="ngo/incoming-donations" element={<IncomingDonations />} />
          <Route
          path="ngo/receipt-confirmation"
          element={<DeliveryReceiptConfirmation />}
          />
          <Route
          path="ngo/verification"
          element={<NGOVerification />}
          />
        </Route>
      <Route path="admin/dashboard" element={<AdminDashboard />} />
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
