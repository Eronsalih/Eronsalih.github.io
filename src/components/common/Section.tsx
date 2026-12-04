import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Container } from './Container'

interface SectionProps {
  id: string
  title: string
  intro?: string
  link?: { to: string; label: string }
  children: ReactNode
}

export function Section({ id, title, intro, link, children }: SectionProps) {
  return (
    <section aria-labelledby={`${id}-title`} className="py-12 sm:py-16">
      <Container>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id={`${id}-title`} className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {title}
            </h2>
            {intro && <p className="text-muted mt-2 max-w-2xl">{intro}</p>}
          </div>
          {link && (
            <Link
              to={link.to}
              className="text-accent inline-flex items-center gap-1 text-sm font-medium hover:underline"
            >
              {link.label} <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          )}
        </div>
        {children}
      </Container>
    </section>
  )
}
