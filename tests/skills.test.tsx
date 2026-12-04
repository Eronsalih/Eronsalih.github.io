import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { projects } from '@/data/projects'
import { categories, skills } from '@/data/skills'
import { filterSkills } from '@/utils/skills'
import { renderApp } from './renderApp'

describe('skills data integrity', () => {
  it('has unique ids and valid category and project references', async () => {
    expect(new Set(skills.map((s) => s.id)).size).toBe(skills.length)
    for (const s of skills) {
      expect(categories.some((c) => c.id === s.category)).toBe(true)
      for (const p of s.relatedProjects) expect(projects.some((x) => x.id === p)).toBe(true)
    }
  })

  it('never claims practical experience without evidence', async () => {
    for (const s of skills) {
      if (s.status === 'Practical Experience')
        expect(s.practicalExperience.length).toBeGreaterThan(0)
      if (s.status !== 'Practical Experience') expect(s.practicalExperience).toEqual([])
    }
  })

  it('lists AWS Database Services as currently learning and Kubernetes as local only', async () => {
    expect(skills.find((s) => s.id === 'aws-databases')?.status).toBe('Currently Learning')
    expect(skills.find((s) => s.id === 'kubernetes')?.scopeNote).toMatch(/local/i)
  })
})

describe('filterSkills', () => {
  it('filters by group, status and search text together', async () => {
    expect(filterSkills(skills, 'cloud', '').map((s) => s.id)).toEqual(['azure', 'aws'])
    expect(filterSkills(skills, 'learning', '').map((s) => s.id)).toEqual(['aws-databases'])
    expect(filterSkills(skills, 'devops', 'ReplicaSets').map((s) => s.id)).toEqual(['kubernetes'])
    expect(filterSkills(skills, 'cloud', 'docker')).toEqual([])
  })
})

describe('Skills page', () => {
  it('renders the dashboard with category sections', async () => {
    await renderApp('/skills')
    expect(screen.getByRole('heading', { name: 'My Engineering Toolkit' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Containerization/ })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Continuous Learning Journey' })).toBeInTheDocument()
  })

  it('filters by category button', async () => {
    await renderApp('/skills')
    await userEvent.click(screen.getByRole('button', { name: 'Cloud' }))
    expect(screen.getByRole('button', { name: /Microsoft Azure/ })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /Docker Compose/ })).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Cloud' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('shows only learning items under Currently Learning', async () => {
    await renderApp('/skills')
    await userEvent.click(screen.getByRole('button', { name: 'Currently Learning' }))
    expect(screen.getByRole('button', { name: /AWS Database Services/ })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /Microsoft Azure/ })).not.toBeInTheDocument()
  })

  it('searches and shows an empty state', async () => {
    await renderApp('/skills')
    const search = screen.getByRole('searchbox', { name: 'Search technologies' })
    await userEvent.type(search, 'kubern')
    expect(screen.getByRole('button', { name: /Kubernetes/ })).toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent('1 technology shown')
    await userEvent.clear(search)
    await userEvent.type(search, 'zzzzzz')
    expect(screen.getByText(/No technologies match/)).toBeInTheDocument()
  })

  it('opens details in an accessible dialog and closes with Escape', async () => {
    await renderApp('/skills')
    await userEvent.click(screen.getByRole('button', { name: /Kubernetes/ }))
    const dialog = screen.getByRole('dialog', { name: 'Kubernetes' })
    expect(within(dialog).getByText(/No production Kubernetes experience/)).toBeInTheDocument()
    expect(within(dialog).getByText('ReplicaSets')).toBeInTheDocument()
    await userEvent.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('shows project links for practical technologies', async () => {
    await renderApp('/skills')
    await userEvent.click(screen.getByRole('button', { name: /Docker Compose/ }))
    const dialog = screen.getByRole('dialog')
    expect(within(dialog).getByRole('link', { name: 'Inspire-Ink' })).toBeInTheDocument()
  })
})
