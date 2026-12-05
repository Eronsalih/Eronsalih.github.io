import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { devopsTopics, localDiagram, publicDiagram } from '@/data/devops'
import { projects } from '@/data/projects'
import { renderApp } from './renderApp'

describe('project data integrity', () => {
  it('does not invent links, screenshots or challenges', async () => {
    for (const p of projects) {
      expect(p.links).toEqual({})
      expect(p.screenshots).toEqual([])
      expect(p.challenges).toEqual([])
    }
  })

  it('keeps TAVORA roadmap items out of implemented features', async () => {
    const tavora = projects.find((p) => p.id === 'tavora-pos')!
    expect(tavora.status).toBe('In development')
    const implemented = tavora.implemented.join(' ').toLowerCase()
    expect(implemented).not.toMatch(/paddle|super-admin|custom domain/)
    expect(tavora.roadmap.join(' ')).toMatch(/Paddle/)
  })
})

describe('Projects page', () => {
  it('shows TAVORA first with separated implemented, in-development and roadmap lists', async () => {
    await renderApp('/projects')
    const panel = screen.getByRole('tabpanel')
    expect(within(panel).getByRole('heading', { name: 'TAVORA POS' })).toBeInTheDocument()
    expect(within(panel).getByRole('heading', { name: 'Implemented features' })).toBeInTheDocument()
    expect(within(panel).getByRole('heading', { name: 'Under development' })).toBeInTheDocument()
    expect(within(panel).getByRole('heading', { name: 'Roadmap' })).toBeInTheDocument()
    expect(within(panel).queryByRole('heading', { name: 'Technical challenges' })).toBeNull()
    expect(within(panel).queryByRole('link', { name: /GitHub repository|Live demo/ })).toBeNull()
  })

  it('switches projects with the tabs and with arrow keys', async () => {
    await renderApp('/projects')
    await userEvent.click(screen.getByRole('tab', { name: 'Inspire-Ink' }))
    expect(screen.getByRole('heading', { name: 'Inspire-Ink' })).toBeInTheDocument()
    await userEvent.keyboard('{ArrowRight}')
    expect(screen.getByRole('tab', { name: 'FastAPI Microservices App' })).toHaveAttribute(
      'aria-selected',
      'true',
    )
  })

  it('explains diagram components when selected', async () => {
    await renderApp('/projects')
    await userEvent.click(screen.getByRole('tab', { name: 'Inspire-Ink' }))
    await userEvent.click(screen.getByRole('button', { name: 'GHCR' }))
    expect(screen.getByText('Stores the built images.')).toBeInTheDocument()
  })
})

describe('DevOps page', () => {
  it('has both architecture diagrams and the static-hosting clarification', async () => {
    await renderApp('/devops')
    expect(screen.getByRole('list', { name: localDiagram.title })).toBeInTheDocument()
    expect(screen.getByRole('list', { name: publicDiagram.title })).toBeInTheDocument()
    expect(
      screen.getByText(/does not run Docker containers or Kubernetes workloads/),
    ).toBeInTheDocument()
  })

  it('covers all eight engineering topics', async () => {
    await renderApp('/devops')
    expect(devopsTopics).toHaveLength(8)
    for (const t of devopsTopics) {
      expect(screen.getByRole('heading', { name: t.title })).toBeInTheDocument()
    }
  })

  it('only claims what has been built and verified', async () => {
    // Update this list only when a topic has been built and verified.
    const implemented = devopsTopics.filter((t) => t.status === 'Implemented').map((t) => t.id)
    expect(implemented).toEqual([
      'containerization',
      'orchestration',
      'cicd',
      'configuration',
      'health',
      'deployment',
      'documentation',
    ])
    expect(localDiagram.status).toBe('Implemented')
    expect(publicDiagram.status).toBe('Implemented')
  })
})
