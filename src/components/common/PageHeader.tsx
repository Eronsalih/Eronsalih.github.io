import type { ReactNode } from 'react'
import { Container } from './Container'

export function PageHeader({
  title,
  subtitle,
  children,
}: {
  title: string
  subtitle?: string
  children?: ReactNode
}) {
  return (
    <header className="border-border bg-surface/60 border-b py-12 sm:py-16">
      <Container>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
        {subtitle && <p className="text-muted mt-3 max-w-2xl text-lg">{subtitle}</p>}
        {children}
      </Container>
    </header>
  )
}
