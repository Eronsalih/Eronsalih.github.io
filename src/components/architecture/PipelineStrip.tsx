import { Boxes, Cloud, GitBranch, Package } from 'lucide-react'

// Mirrors the delivery flow described in the CV (Git -> GitHub Actions -> GHCR -> Azure VM).
const steps = [
  { icon: GitBranch, label: 'Commit', detail: 'Git & GitHub' },
  { icon: Boxes, label: 'Build', detail: 'GitHub Actions + Docker' },
  { icon: Package, label: 'Publish', detail: 'GitHub Container Registry' },
  { icon: Cloud, label: 'Deploy', detail: 'Azure VM over SSH' },
]

export function PipelineStrip() {
  return (
    <ol
      aria-label="Delivery pipeline"
      className="border-border bg-surface shadow-soft grid gap-3 rounded-3xl border p-5 sm:grid-cols-2"
    >
      {steps.map(({ icon: Icon, label, detail }, i) => (
        <li key={label} className="bg-bg flex items-center gap-3 rounded-2xl p-3">
          <span className="bg-accent-soft text-accent flex size-10 shrink-0 items-center justify-center rounded-xl">
            <Icon className="size-5" aria-hidden="true" />
          </span>
          <span>
            <span className="text-muted block font-mono text-xs">0{i + 1}</span>
            <span className="block text-sm font-medium">{label}</span>
            <span className="text-muted block text-xs">{detail}</span>
          </span>
        </li>
      ))}
    </ol>
  )
}
