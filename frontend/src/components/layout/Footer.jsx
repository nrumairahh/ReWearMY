import { Link } from 'react-router-dom'
import { Container } from '@/components/ui'
import { FOOTER_LINKS, SITE } from '@/config/navigation'
import Logo from './Logo'

const YEAR = new Date().getFullYear()

/** Site footer: brand blurb + link columns (edit FOOTER_LINKS in config/navigation.js). */
export default function Footer() {
  return (
    <footer className="mt-auto bg-primary text-white">
      <Container size="xl" className="grid gap-10 py-12 md:grid-cols-3">
        <div className="flex flex-col gap-3">
          <Logo tone="light" />
          <p className="max-w-xs text-sm leading-relaxed text-white/75">{SITE.description}</p>
        </div>

        {Object.entries(FOOTER_LINKS).map(([group, links]) => (
          <nav key={group} aria-label={group}>
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-sage md:text-sm">
              {group}
            </h2>
            <ul className="flex flex-col gap-2">
              {links.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm text-white/75 transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </Container>
      <div className="border-t border-white/10">
        <Container size="xl" className="py-5 text-xs text-white/60">
          © {YEAR} ReWearMY. A university project — {SITE.tagline}
        </Container>
      </div>
    </footer>
  )
}
