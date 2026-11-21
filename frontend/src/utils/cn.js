import { clsx } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

// Teach tailwind-merge about our custom design tokens so that, for example,
// passing className="bg-sage" to a component correctly replaces its default bg.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      color: [
        'primary',
        'primary-hover',
        'primary-active',
        'sage',
        'sage-strong',
        'canvas',
        'surface',
        'line',
        'ink',
        'ink-soft',
        'ink-faint',
        'warning',
        'warning-soft',
        'danger',
        'danger-soft',
      ],
      radius: ['control', 'card'],
      shadow: ['card', 'card-hover'],
    },
  },
})

/** Join class names and resolve Tailwind conflicts (last one wins). */
export function cn(...inputs) {
  return twMerge(clsx(inputs))
}
