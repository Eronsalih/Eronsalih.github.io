import { ArchitectureDiagram } from '@/components/architecture/ArchitectureDiagram'
import { Badge, type BadgeTone } from '@/components/common/Badge'
import { Card } from '@/components/common/Card'
import { ExternalButtonLink } from '@/components/common/Button'
import type { Project, ProjectStatus } from '@/types'

const tone: Record<ProjectStatus, BadgeTone> = {
  Implemented: 'success',
  'In development': 'warning',
  Planned: 'info',
}

function List({ title, items, badge }: { title: string; items: string[]; badge?: ProjectStatus }) {
  if (items.length === 0) return null
  return (
    <Card>
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-semibold">{title}</h3>
        {badge && <Badge tone={tone[badge]}>{badge}</Badge>}
      </div>
      <ul className="text-muted mt-3 list-disc space-y-1 pl-5 text-sm">
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </Card>
  )
}

export function ProjectDetail({ project }: { project: Project }) {
  const { links, screenshots } = project
  return (
    <article aria-labelledby={`project-${project.id}`} className="space-y-6">
      <div>
        <div className="flex flex-wrap items-center gap-3">
          <h2 id={`project-${project.id}`} className="text-2xl font-semibold tracking-tight">
            {project.name}
          </h2>
          <Badge tone={tone[project.status]}>{project.status}</Badge>
        </div>
        <p className="text-muted mt-3 max-w-3xl">{project.description}</p>
        <p className="mt-3 max-w-3xl text-sm">
          <span className="font-semibold">{project.context.label}: </span>
          <span className="text-muted">{project.context.text}</span>
        </p>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technology stack">
          {project.stack.map((s) => (
            <li key={s}>
              <Badge>{s}</Badge>
            </li>
          ))}
        </ul>
        {(links.repo || links.demo) && (
          <div className="mt-4 flex flex-wrap gap-3">
            {links.repo && (
              <ExternalButtonLink href={links.repo}>GitHub repository</ExternalButtonLink>
            )}
            {links.demo && <ExternalButtonLink href={links.demo}>Live demo</ExternalButtonLink>}
          </div>
        )}
      </div>

      <ArchitectureDiagram key={project.id} diagram={project.diagram} />

      <div className="grid gap-4 md:grid-cols-2">
        <List title="Implemented features" items={project.implemented} badge="Implemented" />
        <List title="Under development" items={project.inDevelopment} badge="In development" />
        <List title="Roadmap" items={project.roadmap} badge="Planned" />
        <List title="DevOps implementation" items={project.devops} />
        <List title="Technical challenges" items={project.challenges} />
      </div>

      {screenshots.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2">
          {screenshots.map((s) => (
            <img
              key={s.src}
              src={s.src}
              alt={s.alt}
              loading="lazy"
              className="border-border rounded-2xl border"
            />
          ))}
        </div>
      )}
    </article>
  )
}
