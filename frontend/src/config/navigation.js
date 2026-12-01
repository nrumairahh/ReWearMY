import { Building2, Camera, ClipboardList, HandHeart, Inbox, LayoutDashboard, MessageSquare, PlusCircle, ShieldCheck, Shirt, Store } from 'lucide-react'

export const SITE = {
  name: 'ReWearMY',
  tagline: 'Give clothes a second life.',
  description:
    'Resell pre-owned clothing or donate it to verified NGOs. ReWearMY makes reusing clothes simple.',
}

/**
 * Links in the public navbar. To add a page (e.g. ReGive once your teammates'
 * route exists), add one line here and it appears in the desktop and mobile menu.
 * Links containing "#" scroll to a section on that page.
 */
export const PUBLIC_NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Marketplace', to: '/marketplace' },
  { label: 'How it works', to: '/#how-it-works' },
]

/** Links in the signed-in account sidebar. */
export const ACCOUNT_NAV_LINKS = [
  { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
  { label: 'My enquiries', to: '/enquiries', icon: ClipboardList },
  { label: 'Browse marketplace', to: '/marketplace', icon: Store },
  { label: 'Capture an item', to: '/sell/capture', icon: Camera },
  { label: 'My resale listings', to: '/sell/listings', icon: Shirt },
  { label: 'My donations', to: '/donate/tracking', icon: HandHeart },
  { label: 'Buyer enquiries', to: '/seller/enquiries', icon: MessageSquare },
]

/** Extra links for NGO accounts (shown when the user’s role is ngo). */
export const NGO_NAV_LINKS = [
  { label: 'NGO dashboard', to: '/ngo/dashboard', icon: LayoutDashboard },
  { label: 'My requests', to: '/ngo/requests', icon: ClipboardList },
  { label: 'New request', to: '/ngo/requests/new', icon: PlusCircle },
  { label: 'Incoming donations', to: '/ngo/donations', icon: Inbox },
  { label: 'Organisation details', to: '/ngo/profile', icon: Building2 },
]

/** Extra links for admin accounts (shown when the user’s role is admin). */
export const ADMIN_NAV_LINKS = [
  { label: 'Admin dashboard', to: '/admin', icon: LayoutDashboard },
  { label: 'NGO verification', to: '/admin/verification', icon: ShieldCheck },
]

export const FOOTER_LINKS = {
  Platform: [
    { label: 'Marketplace', to: '/marketplace' },
    { label: 'How it works', to: '/#how-it-works' },
  ],
  Account: [
    { label: 'Log in', to: '/login' },
    { label: 'Create an account', to: '/register' },
  ],
}
