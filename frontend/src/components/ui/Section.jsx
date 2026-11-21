import { cn } from '@/utils/cn'
import Container from './Container'

const TONES = {
  default: '',
  sage: 'bg-sage',
  surface: 'bg-surface',
  primary: 'bg-primary text-white [&_h1]:text-white [&_h2]:text-white [&_h3]:text-white',
}

/**
 * A full-width page band with vertical spacing and a centred Container inside.
 * Use it to stack landing-page sections: <Section tone="sage">…</Section>
 */
export default function Section({
  tone = 'default',
  containerSize = 'lg',
  className,
  containerClassName,
  children,
  ...rest
}) {
  return (
    <section className={cn('py-12 md:py-16 lg:py-20', TONES[tone], className)} {...rest}>
      <Container size={containerSize} className={containerClassName}>
        {children}
      </Container>
    </section>
  )
}
