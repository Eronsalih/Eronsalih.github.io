import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge } from '@/components/common/Badge'
import { projects } from '@/data/projects'
import type { Skill } from '@/types'
import { getCategory } from '@/utils/skills'
import { StatusBadge } from './StatusBadge'
import { TechIcon } from './TechIcon'

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'

export function SkillModal({ skill, onClose }: { skill: Skill; onClose: () => void }) {
  const panel = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    panel.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') return onClose()
      if (e.key !== 'Tab' || !panel.current) return
      // Keep keyboard focus inside the dialog.
      const items = Array.from(panel.current.querySelectorAll<HTMLElement>(FOCUSABLE))
      if (items.length === 0) return
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
      previouslyFocused?.focus()
    }
  }, [onClose])

  const related = projects.filter((p) => skill.relatedProjects.includes(p.id))

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-6"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="skill-dialog-title"
        tabIndex={-1}
        className="border-border bg-surface shadow-lift max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border p-6 sm:rounded-3xl"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="bg-accent-soft text-accent flex size-12 items-center justify-center rounded-xl">
              <TechIcon name={skill.icon} className="size-7" />
            </span>
            <div>
              <h2 id="skill-dialog-title" className="text-xl font-semibold">
                {skill.name}
              </h2>
              <p className="text-muted font-mono text-xs">{getCategory(skill.category)?.label}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="hover:bg-accent-soft inline-flex size-9 shrink-0 items-center justify-center rounded-lg"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <StatusBadge status={skill.status} />
        </div>
        <p className="text-muted mt-4">{skill.description}</p>

        {skill.scopeNote && (
          <p className="border-border bg-accent-soft mt-4 rounded-xl border p-3 text-sm">
            {skill.scopeNote}
          </p>
        )}

        <h3 className="mt-6 font-semibold">Technical knowledge</h3>
        <ul className="mt-3 flex flex-wrap gap-2">
          {skill.topics.map((t) => (
            <li key={t}>
              <Badge>{t}</Badge>
            </li>
          ))}
        </ul>

        <h3 className="mt-6 font-semibold">Practical experience</h3>
        {skill.practicalExperience.length > 0 ? (
          <ul className="text-muted mt-3 list-disc space-y-1 pl-5 text-sm">
            {skill.practicalExperience.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        ) : (
          <p className="text-muted mt-3 text-sm">
            No project use is claimed for this technology yet.
          </p>
        )}

        {related.length > 0 && (
          <>
            <h3 className="mt-6 font-semibold">Related projects</h3>
            <ul className="mt-3 flex flex-wrap gap-3 text-sm">
              {related.map((p) => (
                <li key={p.id}>
                  <Link
                    to="/projects"
                    onClick={onClose}
                    className="text-accent font-medium hover:underline"
                  >
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>,
    document.body,
  )
}
