import { Link } from 'react-router-dom'
import Badge from './Badge'
import Card from './Card'

/**
 * Icon tile used for feature highlights (Landing) and quick actions (Dashboard).
 *   <FeatureTile icon={Store} title="Browse" text="Find pre-loved clothing." to="/marketplace" />
 *   <FeatureTile icon={Heart} title="Donate" text="…" soon />      (not clickable, "Coming soon")
 */
export default function FeatureTile({ icon: Icon, title, text, to, soon }) {
  const body = (
    <>
      <span className="grid size-12 place-items-center rounded-xl bg-sage text-primary">
        <Icon className="size-6" aria-hidden="true" />
      </span>
      <span className="font-semibold text-ink">{title}</span>
      <span className="text-sm text-ink-soft">{text}</span>
      {soon && <Badge tone="neutral">Coming soon</Badge>}
    </>
  )
  const classes = 'flex h-full flex-col items-center gap-2 p-5 text-center'

  return to ? (
    <Link to={to} className="block h-full rounded-card focus-visible:outline-offset-4">
      <Card padding="none" hoverable className={classes}>
        {body}
      </Card>
    </Link>
  ) : (
    <Card padding="none" className={classes}>
      {body}
    </Card>
  )
}
