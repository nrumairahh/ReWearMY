import { PageHeader } from '@/components/layout'
import { Card, StatusBadge } from '@/components/ui'

/** Dev-only page shown inside AccountLayout at /dev/account-layout. */
export default function AccountLayoutPreview() {
  return (
    <>
      <PageHeader
        title="Account layout preview"
        description="This is how Dashboard and Enquiries will sit next to the sidebar."
      />
      <Card className="flex flex-wrap items-center gap-3">
        <p className="text-ink-soft">Content area</p>
        <StatusBadge status="pending" />
        <StatusBadge status="accepted" />
      </Card>
    </>
  )
}
