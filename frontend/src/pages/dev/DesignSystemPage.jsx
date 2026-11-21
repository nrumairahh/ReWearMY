import { useState } from 'react'
import { Heart, Send, Sparkles } from 'lucide-react'
import { PageHeader } from '@/components/layout'
import { AiConditionReport, ConditionBadge, ProductGrid } from '@/components/product'
import {
  Badge,
  Button,
  Card,
  Container,
  Input,
  SearchBar,
  Select,
  StatusBadge,
  Textarea,
} from '@/components/ui'
import { STATUS_CONFIG } from '@/config/status'
import { CONDITION_CONFIG } from '@/config/condition'
import { MOCK_LISTINGS } from '@/data/mock/listings'

const SWATCHES = [
  { name: 'primary', value: '#174C3A', className: 'bg-primary' },
  { name: 'sage', value: '#E8F2EA', className: 'bg-sage' },
  { name: 'canvas', value: '#F8FAF7', className: 'bg-canvas' },
  { name: 'ink', value: '#1F2933', className: 'bg-ink' },
  { name: 'warning', value: '#8A5A00', className: 'bg-warning' },
  { name: 'danger', value: '#B42318', className: 'bg-danger' },
]

function Block({ title, children }) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-xl md:text-2xl">{title}</h2>
      {children}
    </section>
  )
}

/** Dev-only living style guide at /dev/design-system. Not part of the six assigned pages. */
export default function DesignSystemPage() {
  const [query, setQuery] = useState('')
  const [submitted, setSubmitted] = useState('')

  return (
    <Container size="xl" className="flex flex-col gap-12 py-10">
      <PageHeader
        title="ReWearMY design system"
        description="Every shared component in one place. Dev-only page: remove the /dev routes before the final demo."
      />

      <Block title="Colours">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {SWATCHES.map((swatch) => (
            <Card key={swatch.name} padding="sm" className="flex flex-col gap-2">
              <div className={`h-14 rounded-control border border-line ${swatch.className}`} />
              <p className="text-sm font-semibold">{swatch.name}</p>
              <p className="text-xs text-ink-faint">{swatch.value}</p>
            </Card>
          ))}
        </div>
      </Block>

      <Block title="Buttons">
        <div className="flex flex-wrap items-center gap-3">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Danger</Button>
          <Button leftIcon={Send}>With icon</Button>
          <Button loading>Loading</Button>
          <Button disabled>Disabled</Button>
          <Button size="sm">Small</Button>
          <Button size="lg" leftIcon={Heart}>Large</Button>
        </div>
      </Block>

      <Block title="Badges">
        <div className="flex flex-wrap gap-2">
          {Object.keys(STATUS_CONFIG).map((status) => (
            <StatusBadge key={status} status={status} />
          ))}
          {Object.keys(CONDITION_CONFIG).map((condition) => (
            <ConditionBadge key={condition} condition={condition} />
          ))}
          <Badge icon={Sparkles}>Custom badge</Badge>
        </div>
      </Block>

      <Block title="Search bar">
        <SearchBar value={query} onChange={setQuery} onSubmit={setSubmitted} className="max-w-xl" />
        <p className="text-sm text-ink-soft">Last submitted search: “{submitted}”</p>
      </Block>

      <Block title="Form inputs">
        <Card className="grid gap-4 md:grid-cols-2">
          <Input label="Full name" placeholder="Aisyah Rahman" required />
          <Input label="Email" type="email" placeholder="you@example.com" hint="We’ll never share it." />
          <Input label="Password" type="password" error="Use at least 8 characters." />
          <Select label="Size" defaultValue="">
            <option value="">All sizes</option>
            <option>S</option>
            <option>M</option>
            <option>L</option>
          </Select>
          <Textarea
            label="Message to seller"
            placeholder="Is this still available?"
            wrapperClassName="md:col-span-2"
          />
        </Card>
      </Block>

      <Block title="AI condition report states">
        <p className="text-sm text-ink-soft">
          Layout preview only. The “completed” card uses placeholder numbers to show the design; it is NOT model output.
          Real listings only ever show what the backend returns.
        </p>
        <div className="grid gap-4 md:grid-cols-3">
          <AiConditionReport report={null} />
          <AiConditionReport report={{ status: 'pending' }} />
          <AiConditionReport
            report={{
              status: 'completed',
              proposedGrade: 'good',
              defects: { holes: 0, spots: 0 },
              annotatedImageUrl: null,
              generatedAt: null,
            }}
          />
        </div>
      </Block>

      <Block title="Product cards (sample data)">
        <ProductGrid listings={MOCK_LISTINGS} />
      </Block>
    </Container>
  )
}
