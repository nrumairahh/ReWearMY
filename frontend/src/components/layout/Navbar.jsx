import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { LayoutDashboard, LogOut, Menu, X } from 'lucide-react'
import { Button, Container } from '@/components/ui'
import { PUBLIC_NAV_LINKS } from '@/config/navigation'
import { useAuth } from '@/hooks/useAuth'
import { cn } from '@/utils/cn'
import Logo from './Logo'

const desktopLink = ({ isActive }) =>
  cn(
    'rounded-full px-4 py-2 text-sm font-medium transition-colors',
    isActive ? 'bg-sage text-primary' : 'text-ink-soft hover:bg-sage hover:text-primary',
  )

const mobileLink = ({ isActive }) =>
  cn(
    'rounded-control px-4 py-3 text-base font-medium',
    isActive ? 'bg-sage text-primary' : 'text-ink hover:bg-sage',
  )

/** NavLink for real pages, plain Link for "/#section" anchors (they should never look "active"). */
function NavItem({ link, className, onClick }) {
  if (link.to.includes('#')) {
    return (
      <Link to={link.to} onClick={onClick} className={className({ isActive: false })}>
        {link.label}
      </Link>
    )
  }
  return (
    <NavLink to={link.to} end={link.to === '/'} onClick={onClick} className={className}>
      {link.label}
    </NavLink>
  )
}

/**
 * Sticky top bar for public pages.
 * Desktop: logo | links | auth actions.   Mobile: logo + menu button opening a panel.
 * Shows Log in / Sign up when signed out, and Dashboard / Log out when signed in.
 */
export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { isAuthenticated, signOut } = useAuth()
  const close = () => setOpen(false)

  // Escape closes the mobile menu.
  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => event.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/90 backdrop-blur">
      <Container size="xl" className="flex h-16 items-center justify-between gap-4">
        <Logo onClick={close} />

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {PUBLIC_NAV_LINKS.map((link) => (
            <NavItem key={link.to} link={link} className={desktopLink} />
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          {isAuthenticated ? (
            <>
              <Button to="/dashboard" variant="secondary" size="sm" leftIcon={LayoutDashboard}>
                Dashboard
              </Button>
              <Button variant="ghost" size="sm" leftIcon={LogOut} onClick={signOut}>
                Log out
              </Button>
            </>
          ) : (
            <>
              <Button to="/login" variant="ghost" size="sm">
                Log in
              </Button>
              <Button to="/register" size="sm">
                Sign up
              </Button>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="grid size-10 place-items-center rounded-full text-ink hover:bg-sage md:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </Container>

      {open && (
        <div id="mobile-menu" className="border-t border-line bg-canvas md:hidden">
          <Container size="xl" className="flex flex-col gap-1 py-4">
            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {PUBLIC_NAV_LINKS.map((link) => (
                <NavItem key={link.to} link={link} className={mobileLink} onClick={close} />
              ))}
            </nav>
            <div className="mt-3 flex flex-col gap-2 border-t border-line pt-4">
              {isAuthenticated ? (
                <>
                  <Button to="/dashboard" variant="secondary" fullWidth onClick={close}>
                    Dashboard
                  </Button>
                  <Button
                    variant="ghost"
                    fullWidth
                    onClick={() => {
                      close()
                      signOut()
                    }}
                  >
                    Log out
                  </Button>
                </>
              ) : (
                <>
                  <Button to="/login" variant="outline" fullWidth onClick={close}>
                    Log in
                  </Button>
                  <Button to="/register" fullWidth onClick={close}>
                    Sign up
                  </Button>
                </>
              )}
            </div>
          </Container>
        </div>
      )}
    </header>
  )
}
