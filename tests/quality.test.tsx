import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import axe from 'axe-core'
import { ErrorBoundary } from '@/components/common/ErrorBoundary'
import { navItems } from '@/data/navigation'
import { renderApp } from './renderApp'

// jsdom cannot compute colours, so contrast is measured separately (see docs/quality.md).
async function violations(container: HTMLElement) {
  const result = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } })
  return result.violations.map(
    (v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`,
  )
}

describe('automated accessibility checks (axe-core)', () => {
  for (const item of navItems) {
    it(`has no violations on ${item.label}`, async () => {
      const { container } = await renderApp(item.path)
      expect(await violations(container)).toEqual([])
    })
  }

  it('has no violations on the 404 page', async () => {
    const { container } = await renderApp('/nope')
    expect(await violations(container)).toEqual([])
  })

  it('has no violations with the skill dialog open', async () => {
    await renderApp('/skills')
    await userEvent.click(screen.getByRole('button', { name: /Kubernetes/ }))
    expect(await violations(document.body)).toEqual([])
  })
})

describe('page titles', () => {
  it('updates the document title per route', async () => {
    await renderApp('/skills')
    expect(document.title).toBe('Skills | Eron Salihu')
  })

  it('uses a distinct title for unknown routes', async () => {
    await renderApp('/nope')
    expect(document.title).toMatch(/not found/i)
  })
})

describe('keyboard support', () => {
  it('skip link moves focus to main content without changing the route', async () => {
    await renderApp('/about')
    await userEvent.click(screen.getByText('Skip to main content'))
    expect(screen.getByRole('main')).toHaveFocus()
    expect(screen.getByRole('heading', { name: 'About', level: 1 })).toBeInTheDocument()
  })

  it('returns focus to the card after closing the dialog', async () => {
    await renderApp('/skills')
    const card = screen.getByRole('button', { name: /Kubernetes/ })
    await userEvent.click(card)
    await userEvent.keyboard('{Escape}')
    expect(card).toHaveFocus()
  })
})

describe('error handling', () => {
  it('shows a friendly message when a component crashes', () => {
    const Boom = () => {
      throw new Error('boom')
    }
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {})
    render(
      <ErrorBoundary>
        <Boom />
      </ErrorBoundary>,
    )
    expect(screen.getByRole('heading', { name: 'Something went wrong' })).toBeInTheDocument()
    spy.mockRestore()
  })
})
