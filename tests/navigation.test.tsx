import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderApp } from './renderApp'

describe('navigation', () => {
  it('renders all seven primary links', async () => {
    await renderApp()
    const nav = screen.getByRole('navigation', { name: 'Primary' })
    for (const label of ['Home', 'About', 'Skills', 'Projects', 'DevOps', 'Education', 'Contact']) {
      expect(within(nav).getByRole('link', { name: label })).toBeInTheDocument()
    }
  })

  it('navigates to a page and marks the link as current', async () => {
    await renderApp()
    const nav = screen.getByRole('navigation', { name: 'Primary' })
    await userEvent.click(within(nav).getByRole('link', { name: 'Skills' }))
    expect(
      await screen.findByRole('heading', { name: /my engineering toolkit/i }),
    ).toBeInTheDocument()
    expect(within(nav).getByRole('link', { name: 'Skills' })).toHaveAttribute(
      'aria-current',
      'page',
    )
  })

  it('shows the 404 page for unknown routes', async () => {
    await renderApp('/does-not-exist')
    expect(screen.getByRole('heading', { name: /page not found/i })).toBeInTheDocument()
  })

  it('opens and closes the mobile menu', async () => {
    await renderApp()
    const toggle = screen.getByRole('button', { name: /open menu/i })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    await userEvent.click(toggle)
    expect(screen.getByRole('navigation', { name: 'Mobile' })).toBeInTheDocument()
    await userEvent.keyboard('{Escape}')
    expect(screen.queryByRole('navigation', { name: 'Mobile' })).not.toBeInTheDocument()
  })
})
