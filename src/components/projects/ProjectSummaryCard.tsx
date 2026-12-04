import { Link } from 'react-router-dom'
import { Badge, type BadgeTone } from '@/components/common/Badge'
import { Card } from '@/components/common/Card'
import type { Project, ProjectStatus } from '@/types'

const tone: Record<ProjectStatus, BadgeTone> = {
  Implemented: 'success',
  'In development': 'warning',
  Planned: 'info',
}

export function ProjectSummaryCard({ project }: { project: Project }) {
  return (
    <Card className="flex h-full flex-col">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-lg font-semibold">{project.name}</h3>
        <Badge tone={tone[project.status]}>{project.status}</Badge>
      </div>
      <p className="text-muted mt-2 text-sm">{project.tagline}</p>
      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technology stack">
        {project.stack.slice(0, 5).map((s) => (
          <li key={s}>
            <Badge>{s}</Badge>
          </li>
        ))}
      </ul>
      <Link to="/projects" className="text-accent mt-auto pt-5 text-sm font-medium hover:underline">
        View project<span className="sr-only">: {project.name}</span>
      </Link>
    </Card>
  )
}
