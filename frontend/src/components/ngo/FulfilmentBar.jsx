/**
 * How much of a request is covered: accepted pieces solid, reserved pieces lighter.
 *   <FulfilmentBar accepted={5} reserved={3} needed={20} />
 */
export default function FulfilmentBar({ accepted, reserved, needed }) {
  const acceptedPct = needed ? Math.min(100, Math.round((accepted / needed) * 100)) : 0
  const reservedPct = needed ? Math.min(100 - acceptedPct, Math.round((reserved / needed) * 100)) : 0

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex flex-wrap justify-between gap-2 text-xs text-ink-soft">
        <span>
          {accepted} accepted · {reserved} reserved
        </span>
        <span>{needed} needed</span>
      </div>
      <div
        role="progressbar"
        aria-label="Fulfilment"
        aria-valuemin={0}
        aria-valuemax={needed}
        aria-valuenow={accepted}
        className="flex h-2 overflow-hidden rounded-full bg-sage"
      >
        <span className="bg-primary" style={{ width: `${acceptedPct}%` }} />
        <span className="bg-primary/40" style={{ width: `${reservedPct}%` }} />
      </div>
    </div>
  )
}
