import { Compass, Rocket, Server } from 'lucide-react'
import { PipelineStrip } from '@/components/architecture/PipelineStrip'
import { Badge } from '@/components/common/Badge'
import { ButtonLink, ExternalButtonLink } from '@/components/common/Button'
import { GithubIcon, LinkedinIcon } from '@/components/common/BrandIcons'
import { Card } from '@/components/common/Card'
import { Container } from '@/components/common/Container'
import { ProfilePhoto } from '@/components/common/ProfilePhoto'
import { Section } from '@/components/common/Section'
import { ProjectSummaryCard } from '@/components/projects/ProjectSummaryCard'
import { featuredSkills } from '@/data/featuredSkills'
import { learning } from '@/data/learning'
import { profile } from '@/data/profile'
import { projects } from '@/data/projects'

export default function Home() {
  return (
    <>
      <section className="border-border border-b py-14 sm:py-20">
        <Container className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="text-accent font-mono text-sm">Hello, I&apos;m</p>
            <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">
              {profile.name}
            </h1>
            <p className="text-muted mt-3 text-xl">{profile.title}</p>
            <p className="text-muted mt-6 max-w-xl">{profile.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink to="/projects">View Projects</ButtonLink>
              <ButtonLink to="/skills" variant="secondary">
                Explore Skills
              </ButtonLink>
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              <ExternalButtonLink href={profile.github} variant="ghost">
                <GithubIcon className="size-4" /> GitHub
              </ExternalButtonLink>
              <ExternalButtonLink href={profile.linkedin} variant="ghost">
                <LinkedinIcon className="size-4" /> LinkedIn
              </ExternalButtonLink>
            </div>
          </div>
          <div className="mx-auto w-full max-w-sm space-y-5">
            <ProfilePhoto className="aspect-square w-full" />
            <PipelineStrip />
          </div>
        </Container>
      </section>

      <Section
        id="overview"
        title="Professional overview"
        link={{ to: '/about', label: 'More about me' }}
      >
        <p className="text-muted max-w-3xl">
          I completed Cloud &amp; DevOps Engineering training at Ricloud Academy and build real
          projects end to end. I am looking for a role where I can contribute to both development
          and DevOps work while growing alongside experienced engineers.
        </p>
      </Section>

      <Section
        id="skills"
        title="Featured technical skills"
        link={{ to: '/skills', label: 'Full toolkit' }}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          {featuredSkills.map((g) => (
            <Card key={g.group}>
              <h3 className="font-medium">{g.group}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {g.items.map((i) => (
                  <li key={i}>
                    <Badge>{i}</Badge>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </Section>

      <Section
        id="projects"
        title="Featured projects"
        link={{ to: '/projects', label: 'All projects' }}
      >
        <div className="grid gap-4 lg:grid-cols-3">
          {projects.map((p) => (
            <ProjectSummaryCard key={p.id} project={p} />
          ))}
        </div>
      </Section>

      <Section
        id="devops"
        title="DevOps engineering"
        intro="Automation from commit to running server."
        link={{ to: '/devops', label: 'Engineering beyond the code' }}
      >
        <Card className="flex items-start gap-4">
          <Server className="text-accent mt-1 size-6 shrink-0" aria-hidden="true" />
          <p className="text-muted">
            My projects are containerized with Docker and Docker Compose, built and published by
            GitHub Actions, and deployed to Azure Linux virtual machines over SSH. This portfolio is
            itself an engineering project, documented on the DevOps page.
          </p>
        </Card>
      </Section>

      <Section id="learning" title="Currently learning">
        <div className="grid gap-4 sm:grid-cols-2">
          {learning.map((l) => (
            <Card key={l.id}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-muted font-mono text-xs">{l.area}</p>
                  <h3 className="mt-1 font-semibold">{l.topic}</h3>
                </div>
                <Badge tone="warning">{l.status}</Badge>
              </div>
              <p className="text-muted mt-3 text-sm">{l.description}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section id="cta" title="Let's talk">
        <Card className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-muted flex items-center gap-3">
            <Rocket className="text-accent size-5" aria-hidden="true" />
            Interested in working together or have a question?
          </p>
          <ButtonLink to="/contact">
            <Compass className="size-4" aria-hidden="true" /> Get in touch
          </ButtonLink>
        </Card>
      </Section>
    </>
  )
}
