import type { HTMLAttributes } from 'react'

export function Card({ className = '', ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`border-border bg-surface shadow-soft hover:shadow-lift rounded-2xl border p-6 transition-shadow duration-200 ${className}`}
      {...rest}
    />
  )
}
