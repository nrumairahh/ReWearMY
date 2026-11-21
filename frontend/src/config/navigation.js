import { ClipboardList, LayoutDashboard, Store } from 'lucide-react'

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
