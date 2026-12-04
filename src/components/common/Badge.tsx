import type { ReactNode } from 'react'

export type BadgeTone = 'neutral' | 'success' | 'info' | 'warning'

const tones: Record<BadgeTone, string> = {
  neutral: 'bg-accent-soft text-fg',
  success: 'bg-accent-soft text-success',
  info: 'bg-accent-soft text-info',
  warning: 'bg-accent-soft text-warning',
}

export function Badge({ tone = 'neutral', children }: { tone?: BadgeTone; children: ReactNode }) {
  return (
    <span
      className={`border-border inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-xs font-medium ${tones[tone]}`}
    >
      {children}
    </span>
  )
}
