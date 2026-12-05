import {
  siCss,
  siDocker,
  siFastapi,
  siGit,
  siGithub,
  siGithubactions,
  siHtml5,
  siJavascript,
  siKubernetes,
  siLinux,
  siMongodb,
  siNginx,
  siPostgresql,
  siPython,
  siReact,
  siTailwindcss,
} from 'simple-icons'
import {
  Boxes,
  CheckCircle2,
  Cloud,
  Database,
  FileText,
  Globe,
  Hammer,
  HeartPulse,
  KeyRound,
  Lock,
  Monitor,
  Network,
  Package,
  Server,
  SquareTerminal,
  type LucideIcon,
} from 'lucide-react'
import type { IconKey } from '@/types'

// Official brand marks come from Simple Icons (CC0 data; the logos remain trademarks of their owners).
// Azure and AWS marks are not distributed by Simple Icons, so those use neutral Lucide icons.
const brand: Partial<Record<IconKey, { path: string }>> = {
  linux: siLinux,
  git: siGit,
  github: siGithub,
  docker: siDocker,
  githubactions: siGithubactions,
  nginx: siNginx,
  kubernetes: siKubernetes,
  html5: siHtml5,
  css: siCss,
  javascript: siJavascript,
  react: siReact,
  tailwindcss: siTailwindcss,
  python: siPython,
  fastapi: siFastapi,
  postgresql: siPostgresql,
  mongodb: siMongodb,
}
const fallback: Partial<Record<IconKey, LucideIcon>> = {
  windows: Monitor,
  azure: Cloud,
  aws: Cloud,
  ghcr: Package,
  rest: Network,
  microservices: Boxes,
  awsdb: Database,
  browser: Globe,
  code: SquareTerminal,
  ssh: KeyRound,
  build: Hammer,
  server: Server,
  health: HeartPulse,
  https: Lock,
  check: CheckCircle2,
  docs: FileText,
}

export function TechIcon({ name, className = 'size-6' }: { name: IconKey; className?: string }) {
  const mark = brand[name]
  if (mark) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
        <path d={mark.path} />
      </svg>
    )
  }
  const Fallback = fallback[name] ?? Boxes
  return <Fallback className={className} aria-hidden="true" />
}
