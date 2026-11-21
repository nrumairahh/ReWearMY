import { Construction } from 'lucide-react'
import { Card, Container } from '@/components/ui'

/** Temporary stand-in until a real page is built. Delete usages as pages are completed. */
export default function PlaceholderPage({ title, note }) {
  return (
    <Container size="md" className="py-16">
      <Card padding="lg" className="flex flex-col items-center gap-3 text-center">
        <Construction className="size-10 text-primary" aria-hidden="true" />
        <h1 className="text-2xl md:text-3xl">{title}</h1>
        <p className="text-ink-soft">{note ?? 'This page is coming soon.'}</p>
      </Card>
    </Container>
  )
}
