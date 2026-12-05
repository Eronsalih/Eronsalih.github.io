import { ArchitectureDiagram } from '@/components/architecture/ArchitectureDiagram'
import { Badge, type BadgeTone } from '@/components/common/Badge'
import { Card } from '@/components/common/Card'
import { Container } from '@/components/common/Container'
import { PageHeader } from '@/components/common/PageHeader'
import { PageMeta } from '@/components/common/PageMeta'
import { devopsTopics, localDiagram, publicDiagram } from '@/data/devops'
import type { ProjectStatus } from '@/types'

const tone: Record<ProjectStatus, BadgeTone> = {
  Implemented: 'success',
  'In development': 'warning',
  Planned: 'info',
}

export default function DevOps() {
  return (
    <>
      <PageMeta
        title="DevOps"
        description="This portfolio as a DevOps project: Docker, Kubernetes, GitHub Actions CI/CD and GitHub Pages."
      />
      <PageHeader
        title="Engineering Beyond the Code"
        subtitle="This portfolio is also a DevOps project: containers, automation, local orchestration and a free production deployment."
      />
      <Container className="space-y-12 py-12">
        <Card>
          <h2 className="font-semibold">Two environments, two jobs</h2>
          <p className="text-muted mt-2 text-sm">
            Docker and Kubernetes are used locally for development, infrastructure practice and
            testing. The public website is served by GitHub Pages, which hosts the static production
            build. GitHub Pages does not run Docker containers or Kubernetes workloads.
          </p>
        </Card>

        <section aria-labelledby="local-title" className="space-y-4">
          <h2 id="local-title" className="text-2xl font-semibold tracking-tight">
            Local infrastructure architecture
          </h2>
          <p className="text-muted">Select a component to see what it is responsible for.</p>
          <ArchitectureDiagram diagram={localDiagram} />
        </section>

        <section aria-labelledby="public-title" className="space-y-4">
          <h2 id="public-title" className="text-2xl font-semibold tracking-tight">
            Public deployment architecture
          </h2>
          <p className="text-muted">
            Continuous Integration validates a change. Continuous Deployment publishes it. Keeping
            them separate means a failed check can never reach production.
          </p>
          <ArchitectureDiagram diagram={publicDiagram} />
        </section>

        <section aria-labelledby="topics-title" className="space-y-4">
          <h2 id="topics-title" className="text-2xl font-semibold tracking-tight">
            How it is engineered
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {devopsTopics.map((t) => (
              <Card key={t.id}>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-semibold">{t.title}</h3>
                  <Badge tone={tone[t.status]}>{t.status}</Badge>
                </div>
                <p className="text-muted mt-1 text-sm">{t.summary}</p>
                <ul className="text-muted mt-3 list-disc space-y-1 pl-5 text-sm">
                  {t.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </section>
      </Container>
    </>
  )
}
