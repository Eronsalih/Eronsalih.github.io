import { waitFor } from '@testing-library/react'
import { renderApp } from './renderApp'

describe('per-page document metadata', () => {
  it.each([
    ['/about', 'About | Eron Salihu'],
    ['/skills', 'Skills | Eron Salihu'],
    ['/projects', 'Projects | Eron Salihu'],
    ['/devops', 'DevOps | Eron Salihu'],
    ['/contact', 'Contact | Eron Salihu'],
    ['/nope', 'Page not found | Eron Salihu'],
  ])('%s sets its own title and description', async (path, title) => {
    await renderApp(path)
    await waitFor(() => expect(document.title).toBe(title))
    const desc = document.head.querySelector('meta[name="description"]')
    expect(desc?.getAttribute('content')?.length).toBeGreaterThan(10)
  })
})
