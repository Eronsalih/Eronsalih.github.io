import { render, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import App from '@/App'
import { ThemeProvider } from '@/context/ThemeProvider'

/** Renders the app and waits for lazily loaded pages to finish loading. */
export async function renderApp(route = '/') {
  const view = render(
    <ThemeProvider>
      <MemoryRouter initialEntries={[route]}>
        <App />
      </MemoryRouter>
    </ThemeProvider>,
  )
  // Every page renders one h1 inside <main>; its presence means the (possibly lazy) page has loaded.
  // The 5 s timeout (default 1 s) keeps the first lazy import from failing on a busy machine.
  await waitFor(() => expect(document.querySelector('main h1')).not.toBeNull(), { timeout: 5000 })
  return view
}
