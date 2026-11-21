import { ArrowRight, Handshake, HeartHandshake, Leaf, Recycle, Search, Shirt, ShoppingBag } from 'lucide-react'
import { ProductGrid } from '@/components/product'
import { Badge, Button, Card, Container, FeatureTile, LeafDecor, Section } from '@/components/ui'
import { useListings } from '@/hooks/useListings'

// `to` makes a tile clickable; `soon` marks features owned by other modules.
const FEATURES = [
  { icon: ShoppingBag, title: 'Shop pre-loved', text: 'Find quality secondhand clothing.', to: '/marketplace' },
  { icon: HeartHandshake, title: 'Donate for good', text: 'Give clothes to verified NGOs.', soon: true },
  { icon: Handshake, title: 'Support NGOs', text: 'Help meet real clothing needs.', soon: true },
  { icon: Leaf, title: 'Go green', text: 'Reuse more, waste less.', to: '/#how-it-works' },
]

const STEPS = [
  { icon: Search, title: 'Browse & find', text: 'Search and filter secondhand clothing by category, size, condition and price.' },
  { icon: Shirt, title: 'Check the condition', text: 'See clear photos and an AI-assisted condition report on each item.' },
  { icon: Handshake, title: 'Send an enquiry', text: 'Reserve the item by messaging the seller, then arrange the handover together.' },
]

export default function LandingPage() {
  const { listings, loading } = useListings({ limit: 4 })

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-sage via-canvas to-canvas">
        <LeafDecor />
        <Container size="xl" className="relative grid items-center gap-10 py-14 md:py-20 lg:grid-cols-2">
          <div className="flex flex-col items-start gap-6">
            <Badge icon={Recycle}>Sustainable fashion for Malaysia</Badge>
            <h1 className="text-4xl leading-tight md:text-6xl">
              Give Clothes
              <br />
              A Second Life
            </h1>
            <p className="max-w-md text-lg text-ink-soft">
              Buy · Sell · Donate · Empower. Reuse pre-loved clothing through our secondhand marketplace, or give it to NGOs
              that need it.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button to="/register" size="lg" rightIcon={ArrowRight}>
                Get Started
              </Button>
              <Button to="/marketplace" size="lg" variant="outline">
                Browse marketplace
              </Button>
            </div>
          </div>

          {/* Hero visual. To use a real photo, replace this block with:
              <img src="/images/hero.jpg" alt="…" className="rounded-card object-cover" /> */}
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="grid aspect-[4/3] place-items-center rounded-card border border-line bg-surface/70 shadow-card">
              <Shirt className="size-24 text-primary/30 md:size-32" strokeWidth={1} aria-hidden="true" />
            </div>
            <Card padding="sm" className="absolute -bottom-5 left-4 flex items-center gap-3 md:left-8">
              <span className="grid size-10 place-items-center rounded-full bg-sage text-primary">
                <Recycle className="size-5" aria-hidden="true" />
              </span>
              <span className="text-sm font-semibold">Re-use. Resell. Donate.</span>
            </Card>
          </div>
        </Container>
      </section>

      {/* Feature tiles */}
      <Section className="pb-4 md:pb-6 lg:pb-8" containerSize="xl">
        <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {FEATURES.map((feature) => (
            <li key={feature.title}>
              <FeatureTile {...feature} />
            </li>
          ))}
        </ul>
      </Section>

      {/* How it works */}
      <Section id="how-it-works" containerSize="xl">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h2>How it works</h2>
          <p className="mt-2 text-ink-soft">Three simple steps to find your next favourite piece.</p>
        </div>
        <ol className="grid gap-5 md:grid-cols-3">
          {STEPS.map(({ icon: Icon, title, text }, index) => (
            <li key={title}>
              <Card className="flex h-full flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-xl bg-sage text-primary">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <span className="text-3xl font-extrabold text-sage-strong" aria-hidden="true">
                    0{index + 1}
                  </span>
                </div>
                <h3>{title}</h3>
                <p className="text-sm text-ink-soft">{text}</p>
              </Card>
            </li>
          ))}
        </ol>
      </Section>

      {/* Featured listings */}
      <Section tone="sage" containerSize="xl">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h2>Fresh in the marketplace</h2>
            <p className="mt-1 text-ink-soft">Recently listed pre-loved pieces.</p>
          </div>
          <Button to="/marketplace" variant="outline" size="sm" rightIcon={ArrowRight} className="shrink-0 bg-surface">
            View all
          </Button>
        </div>
        {loading ? (
          <p className="text-ink-soft" role="status">
            Loading listings…
          </p>
        ) : (
          <ProductGrid listings={listings} />
        )}
      </Section>

      {/* Call to action */}
      <Section tone="primary" containerSize="md">
        <div className="flex flex-col items-center gap-5 text-center">
          <h2>Ready to give clothes a second life?</h2>
          <p className="max-w-xl text-white/80">Create a free account to send enquiries and track your reservations.</p>
          <Button to="/register" variant="secondary" size="lg">
            Create your account
          </Button>
        </div>
      </Section>
    </>
  )
}
