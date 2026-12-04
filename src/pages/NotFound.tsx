import { Container } from '@/components/common/Container'
import { ButtonLink } from '@/components/common/Button'

export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <p className="text-accent font-mono text-sm">404</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">Page not found</h1>
      <p className="text-muted mx-auto mt-3 max-w-md">
        The page you are looking for does not exist or has been moved.
      </p>
      <ButtonLink to="/" className="mt-8">
        Back to home
      </ButtonLink>
    </Container>
  )
}
