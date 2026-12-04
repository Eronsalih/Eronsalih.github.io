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
  await waitFor(() => expect(document.querySelector('main h1')).not.toBeNull())
  return view
}
