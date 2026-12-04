import { useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { Badge, type BadgeTone } from '@/components/common/Badge'
import { TechIcon } from '@/components/skills/TechIcon'
import type { ArchitectureDiagramData, DiagramNode, ProjectStatus } from '@/types'

const tone: Record<ProjectStatus, BadgeTone> = {
  Implemented: 'success',
  'In development': 'warning',
  Planned: 'info',
}

/**
 * Interactive flow diagram. Stages run left to right on wide screens and top to bottom on narrow
 * ones. Selecting a component explains its responsibility. Built from plain HTML so it is keyboard
 * accessible and needs no diagram library.
 */
export function ArchitectureDiagram({ diagram }: { diagram: ArchitectureDiagramData }) {
  const all = diagram.stages.flatMap((s) => s.nodes)
  const [selected, setSelected] = useState<DiagramNode>(all[0])

  return (
    <figure className="border-border bg-surface shadow-soft rounded-3xl border p-5">
      <figcaption className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <span className="font-semibold">{diagram.title}</span>
        <Badge tone={tone[diagram.status]}>{diagram.status}</Badge>
      </figcaption>

      <ol aria-label={diagram.title} className="flex flex-wrap items-stretch gap-y-2">
        {diagram.stages.map((stage, i) => (
          <li key={stage.title} className="contents">
            <div className="bg-bg w-full rounded-2xl p-3 sm:w-auto sm:min-w-44 sm:flex-1">
              <p className="text-muted mb-2 font-mono text-xs">{stage.title}</p>
              <ul className="space-y-2">
                {stage.nodes.map((node) => (
                  <li key={node.id}>
                    <button
                      type="button"
                      aria-pressed={selected.id === node.id}
                      onClick={() => setSelected(node)}
                      className={`flex w-full items-center gap-2 rounded-xl border px-3 py-2 text-left text-sm transition-colors ${
                        selected.id === node.id
                          ? 'border-accent bg-accent-soft text-fg'
                          : 'border-border bg-surface text-fg hover:bg-accent-soft'
                      }`}
                    >
                      <TechIcon name={node.icon} className="text-accent size-4 shrink-0" />
                      {node.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            {i < diagram.stages.length - 1 && (
              <span
                aria-hidden="true"
                className="text-muted flex w-full items-center justify-center sm:w-8"
              >
                <ChevronRight className="size-5 rotate-90 sm:rotate-0" />
              </span>
            )}
          </li>
        ))}
      </ol>

      <div aria-live="polite" className="border-border bg-bg mt-4 rounded-2xl border p-4 text-sm">
        <p className="font-medium">{selected.label}</p>
        <p className="text-muted mt-1">{selected.detail}</p>
      </div>
      {diagram.caption && <p className="text-muted mt-3 text-xs">{diagram.caption}</p>}
    </figure>
  )
}
