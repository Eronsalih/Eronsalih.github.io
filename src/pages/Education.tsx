import { Award, GraduationCap } from 'lucide-react'
import { Badge } from '@/components/common/Badge'
import { Card } from '@/components/common/Card'
import { Container } from '@/components/common/Container'
import { PageHeader } from '@/components/common/PageHeader'
import { PageMeta } from '@/components/common/PageMeta'
import { education } from '@/data/education'

export default function Education() {
  return (
    <>
      <PageMeta title="Education" description="Education and certifications of Eron Salihu." />
      <PageHeader
        title="Education & Certifications"
        subtitle="Formal education and professional training."
      />
      <Container className="grid gap-4 py-12 md:grid-cols-2">
        {education.map((item) => {
          const Icon = item.kind === 'certification' ? Award : GraduationCap
          return (
            <Card key={item.id}>
              <div className="flex items-start justify-between gap-3">
                <span className="bg-accent-soft text-accent flex size-11 items-center justify-center rounded-xl">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <Badge>{item.kind === 'certification' ? 'Certification' : 'Education'}</Badge>
              </div>
              <h2 className="mt-4 text-lg font-semibold">{item.title}</h2>
              <p className="text-muted mt-1 text-sm">
                {[item.institution, item.location, item.year].filter(Boolean).join(' · ')}
              </p>
            </Card>
          )
        })}
      </Container>
    </>
  )
}
