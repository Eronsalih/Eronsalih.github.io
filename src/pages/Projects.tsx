import { useRef, useState, type KeyboardEvent } from 'react'
import { Container } from '@/components/common/Container'
import { PageHeader } from '@/components/common/PageHeader'
import { PageMeta } from '@/components/common/PageMeta'
import { ProjectDetail } from '@/components/projects/ProjectDetail'
import { projects } from '@/data/projects'

export default function Projects() {
  const [activeId, setActiveId] = useState(projects[0].id)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const active = projects.find((p) => p.id === activeId) ?? projects[0]

  // Arrow keys move between tabs (WAI-ARIA tabs pattern).
  const onKeyDown = (e: KeyboardEvent, index: number) => {
    const last = projects.length - 1
    const next =
      e.key === 'ArrowRight'
        ? index === last
          ? 0
          : index + 1
        : e.key === 'ArrowLeft'
          ? index === 0
            ? last
            : index - 1
          : e.key === 'Home'
            ? 0
            : e.key === 'End'
              ? last
              : null
    if (next === null) return
    e.preventDefault()
    setActiveId(projects[next].id)
    tabs.current[next]?.focus()
  }

  return (
    <>
      <PageMeta
        title="Projects"
        description="Full-stack and DevOps projects: TAVORA POS, Inspire-Ink and a FastAPI microservices app."
      />
      <PageHeader
        title="Projects"
        subtitle="Real engineering projects. Implemented work, work in progress and roadmap items are kept separate."
      />
      <Container className="py-10">
        <div role="tablist" aria-label="Projects" className="flex flex-wrap gap-2">
          {projects.map((p, i) => (
            <button
              key={p.id}
              ref={(el) => {
                tabs.current[i] = el
              }}
              role="tab"
              id={`tab-${p.id}`}
              aria-selected={p.id === activeId}
              aria-controls={`panel-${p.id}`}
              tabIndex={p.id === activeId ? 0 : -1}
              onClick={() => setActiveId(p.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                p.id === activeId
                  ? 'border-accent bg-accent text-on-accent'
                  : 'border-border bg-surface text-muted hover:text-fg'
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>

        <div
          role="tabpanel"
          id={`panel-${active.id}`}
          aria-labelledby={`tab-${active.id}`}
          className="mt-8"
        >
          <ProjectDetail project={active} />
        </div>
      </Container>
    </>
  )
}
