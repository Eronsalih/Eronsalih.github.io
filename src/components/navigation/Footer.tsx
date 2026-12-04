import { Container } from '@/components/common/Container'
import { GithubIcon, LinkedinIcon } from '@/components/common/BrandIcons'
import { profile } from '@/data/profile'

export function Footer() {
  const linkClass =
    'inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg'
  return (
    <footer className="border-border mt-24 border-t py-10">
      <Container className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-medium">{profile.name}</p>
          <p className="text-muted text-sm">{profile.title}</p>
        </div>
        <ul className="flex gap-6">
          <li>
            <a
              className={linkClass}
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <GithubIcon className="size-4" /> GitHub
            </a>
          </li>
          <li>
            <a
              className={linkClass}
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <LinkedinIcon className="size-4" /> LinkedIn
            </a>
          </li>
        </ul>
      </Container>
      <Container className="mt-6">
        <p className="text-muted text-xs">
          © {new Date().getFullYear()} {profile.name}. Built with React, TypeScript and Vite.
        </p>
      </Container>
    </footer>
  )
}
