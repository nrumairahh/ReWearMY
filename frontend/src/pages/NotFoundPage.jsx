import { Button, Container } from '@/components/ui'

export default function NotFoundPage() {
  return (
    <Container size="sm" className="flex flex-col items-center gap-4 py-24 text-center">
      <p className="text-sm font-semibold uppercase tracking-wider text-primary">404</p>
      <h1 className="text-3xl md:text-4xl">We couldn’t find that page</h1>
      <p className="text-ink-soft">The link may be broken, or the page may have moved.</p>
      <Button to="/">Back to home</Button>
    </Container>
  )
}
