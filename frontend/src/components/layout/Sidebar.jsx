import { NavLink } from 'react-router-dom'
import { LogOut } from 'lucide-react'
import { Avatar } from '@/components/ui'
import { ACCOUNT_NAV_LINKS, ADMIN_NAV_LINKS, NGO_NAV_LINKS } from '@/config/navigation'
import { useAuth } from '@/hooks/useAuth'
import { hasRole } from '@/utils/roles'
import { cn } from '@/utils/cn'
import Logo from './Logo'

const linkClass = ({ isActive }) =>
  cn(
    'flex items-center gap-3 rounded-control px-4 py-3 text-sm font-medium transition-colors',
    isActive ? 'bg-sage text-primary' : 'text-ink-soft hover:bg-sage/60 hover:text-primary',
  )

/**
 * Content of the signed-in sidebar: logo, account links, user card + log out.
 * AccountLayout shows it as a fixed column on desktop and inside a drawer on mobile.
 * Add links in ACCOUNT_NAV_LINKS (config/navigation.js).
 */
export default function Sidebar({ onNavigate }) {
  const { user, signOut } = useAuth()
  const roleSections = [
    { role: 'ngo', title: 'Organisation', links: NGO_NAV_LINKS },
    { role: 'admin', title: 'Admin', links: ADMIN_NAV_LINKS },
  ].filter((section) => hasRole(user, section.role))
  const name = user?.user_metadata?.full_name ?? user?.email ?? 'Guest preview'

  return (
    <div className="flex h-full flex-col gap-6 p-5">
      <Logo onClick={onNavigate} />

      <nav aria-label="Account" className="flex flex-col gap-1">
        {ACCOUNT_NAV_LINKS.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} onClick={onNavigate} className={linkClass}>
            <Icon className="size-5 shrink-0" aria-hidden="true" />
            {label}
          </NavLink>
        ))}
      </nav>

      {roleSections.map((section) => (
        <nav key={section.role} aria-label={section.title} className="flex flex-col gap-1">
          <p className="px-4 text-xs font-semibold uppercase tracking-wide text-ink-faint">{section.title}</p>
          {section.links.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} onClick={onNavigate} className={linkClass}>
              <Icon className="size-5 shrink-0" aria-hidden="true" />
              {label}
            </NavLink>
          ))}
        </nav>
      ))}

      <div className="mt-auto flex flex-col gap-3 border-t border-line pt-5">
        <div className="flex items-center gap-3">
          <Avatar name={name} />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-ink">{name}</p>
            {user?.email && name !== user.email && (
              <p className="truncate text-xs text-ink-faint">{user.email}</p>
            )}
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            onNavigate?.()
            signOut()
          }}
          className="flex items-center gap-3 rounded-control px-4 py-2.5 text-sm font-medium text-ink-soft transition-colors hover:bg-sage/60 hover:text-primary"
        >
          <LogOut className="size-5" aria-hidden="true" />
          Log out
        </button>
      </div>
    </div>
  )
}
