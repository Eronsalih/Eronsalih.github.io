import { screen, within } from '@testing-library/react'
import { renderApp } from './renderApp'

describe('Home page', () => {
  it('shows the hero with name, title and primary actions', async () => {
    await renderApp()
    expect(screen.getByRole('heading', { level: 1, name: 'Eron Salihu' })).toBeInTheDocument()
    expect(
      within(screen.getByRole('main')).getByText('Software Developer | Cloud & DevOps Engineer'),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'View Projects' })).toHaveAttribute('href', '/projects')
    expect(screen.getByRole('link', { name: 'Explore Skills' })).toHaveAttribute('href', '/skills')
  })

  it('separates implemented work from work in development', async () => {
    await renderApp()
    const projects = screen.getByRole('region', { name: 'Featured projects' })
    expect(within(projects).getByText('In development')).toBeInTheDocument()
    expect(within(projects).getAllByText('Implemented')).toHaveLength(2)
  })

  it('lists AWS Database Services as currently learning, not completed', async () => {
    await renderApp()
    const learning = screen.getByRole('region', { name: 'Currently learning' })
    expect(within(learning).getByText('AWS Database Services')).toBeInTheDocument()
    expect(within(learning).getByText('Currently Learning')).toBeInTheDocument()
  })
})

describe('Education page', () => {
  it('shows exactly the CV entries', async () => {
    await renderApp('/education')
    expect(screen.getByRole('heading', { name: 'High School Diploma' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Cloud & DevOps Engineering' })).toBeInTheDocument()
    expect(screen.getByText(/Ricloud Academy · 2026/)).toBeInTheDocument()
  })
})

describe('Contact page', () => {
  it('provides a working mailto link and no phone number or form', async () => {
    await renderApp('/contact')
    expect(screen.getByRole('link', { name: /@gmail\.com/ })).toHaveAttribute(
      'href',
      expect.stringMatching(/^mailto:/),
    )
    expect(document.body.textContent).not.toMatch(/\+383/)
    expect(document.querySelector('form')).toBeNull()
  })
})

describe('About page', () => {
  it('renders the profile sections and languages', async () => {
    await renderApp('/about')
    expect(
      screen.getByRole('heading', { name: 'Transition into Cloud & DevOps' }),
    ).toBeInTheDocument()
    expect(screen.getByText('German')).toBeInTheDocument()
  })
})
