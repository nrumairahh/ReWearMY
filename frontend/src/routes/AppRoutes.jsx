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
import ClothingCapturePage from '@/pages/sell/ClothingCapturePage'
import AssessmentPage from '@/pages/sell/AssessmentPage'
import RedistributionPage from '@/pages/sell/RedistributionPage'
import CreateListingPage from '@/pages/sell/CreateListingPage'
import MyListingsPage from '@/pages/sell/MyListingsPage'
import NgoMatchingPage from '@/pages/donate/NgoMatchingPage'
import DonationTrackingPage from '@/pages/donate/DonationTrackingPage'
import SellerEnquiriesPage from '@/pages/seller/SellerEnquiriesPage'
import NgoDashboardPage from '@/pages/ngo/NgoDashboardPage'
import CreateRequestPage from '@/pages/ngo/CreateRequestPage'
import ManageRequestsPage from '@/pages/ngo/ManageRequestsPage'
import IncomingDonationsPage from '@/pages/ngo/IncomingDonationsPage'
import ReceiptPage from '@/pages/ngo/ReceiptPage'
import NgoProfilePage from '@/pages/ngo/NgoProfilePage'
import AdminDashboardPage from '@/pages/admin/AdminDashboardPage'
import VerificationPage from '@/pages/admin/VerificationPage'
import ProtectedRoute from './ProtectedRoute'
import RoleRoute from './RoleRoute'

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
          {/* Seller and donor journey (Person 2) */}
          <Route path="sell/capture" element={<ClothingCapturePage />} />
          <Route path="sell/items/:id/assessment" element={<AssessmentPage />} />
          <Route path="sell/items/:id/path" element={<RedistributionPage />} />
          <Route path="sell/items/:id/list" element={<CreateListingPage />} />
          <Route path="sell/listings" element={<MyListingsPage />} />
          <Route path="donate/items/:id/matches" element={<NgoMatchingPage />} />
          <Route path="donate/tracking" element={<DonationTrackingPage />} />
          <Route path="seller/enquiries" element={<SellerEnquiriesPage />} />
        </Route>

        {/* NGO and admin pages (Person 3). Each role only sees its own. */}
        <Route element={<RoleRoute role="ngo" />}>
          <Route path="ngo/dashboard" element={<NgoDashboardPage />} />
          <Route path="ngo/requests" element={<ManageRequestsPage />} />
          <Route path="ngo/requests/new" element={<CreateRequestPage />} />
          <Route path="ngo/requests/:id/edit" element={<CreateRequestPage />} />
          <Route path="ngo/donations" element={<IncomingDonationsPage />} />
          <Route path="ngo/donations/:donationId/receipt" element={<ReceiptPage />} />
          <Route path="ngo/profile" element={<NgoProfilePage />} />
        </Route>
        <Route element={<RoleRoute role="admin" />}>
          <Route path="admin" element={<AdminDashboardPage />} />
          <Route path="admin/verification" element={<VerificationPage />} />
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
