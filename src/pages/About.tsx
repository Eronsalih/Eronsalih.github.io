import { Card } from '@/components/common/Card'
import { Container } from '@/components/common/Container'
import { PageHeader } from '@/components/common/PageHeader'
import { PageMeta } from '@/components/common/PageMeta'
import { ProfilePhoto } from '@/components/common/ProfilePhoto'
import { learning } from '@/data/learning'
import { profile } from '@/data/profile'

// Written strictly from the CV. No seniority, years of experience or numbers are claimed.
const blocks = [
  {
    title: 'Who I am',
    body: 'I am a software developer and Cloud & DevOps engineer based in Kosovo. I like understanding a product from the user interface all the way down to the server it runs on.',
  },
  {
    title: 'Professional background',
    body: 'I build real projects end to end, including TAVORA POS, a SaaS point-of-sale system for hospitality venues that I am developing as my own product, and two personal full-stack and microservices projects delivered through CI/CD.',
  },
  {
    title: 'Transition into Cloud & DevOps',
    body: 'I completed Cloud & DevOps Engineering training at Ricloud Academy in 2026. It turned my development work into a complete delivery process: containers, pipelines, registries and cloud servers.',
  },
  {
    title: 'Software development',
    body: 'On the frontend I work with React, JavaScript, HTML, CSS and Tailwind CSS. On the backend I build REST APIs with Python and FastAPI, backed by PostgreSQL.',
  },
  {
    title: 'Infrastructure and automation',
    body: 'I package applications with Docker and Docker Compose, automate builds with GitHub Actions, publish images to GitHub Container Registry and deploy to Azure Linux virtual machines over SSH.',
  },
  {
    title: 'Engineering mindset',
    body: 'I value problem solving, reliability and clear communication. I work well on my own on self-directed projects and enjoy teamwork.',
  },
  {
    title: 'Professional goals',
    body: 'I want a role that combines development and DevOps work, where I can contribute from the start and keep growing alongside experienced engineers.',
  },
]

export default function About() {
  return (
    <>
      <PageMeta
        title="About"
        description="Background, mindset and goals of Eron Salihu, a software developer moving into Cloud and DevOps."
      />
      <PageHeader title="About" subtitle="Background, mindset and goals." />
      <Container className="grid gap-10 py-12 lg:grid-cols-[1fr_280px]">
        <div className="space-y-4">
          {blocks.map((b) => (
            <Card key={b.title}>
              <h2 className="text-lg font-semibold">{b.title}</h2>
              <p className="text-muted mt-2">{b.body}</p>
            </Card>
          ))}
          <Card>
            <h2 className="text-lg font-semibold">Continuous learning</h2>
            <p className="text-muted mt-2">
              I keep expanding my Cloud & DevOps knowledge. Right now I am studying{' '}
              {learning.map((l) => l.topic).join(', ')}.
            </p>
          </Card>
        </div>
        <aside className="space-y-6">
          <ProfilePhoto className="aspect-square w-full" />
          <Card>
            <h2 className="font-semibold">Languages</h2>
            <ul className="mt-3 space-y-1 text-sm">
              {profile.languages.map((l) => (
                <li key={l.name} className="flex justify-between">
                  <span>{l.name}</span>
                  <span className="text-muted">{l.level}</span>
                </li>
              ))}
            </ul>
          </Card>
        </aside>
      </Container>
    </>
  )
}
