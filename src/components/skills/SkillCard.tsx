import type { Skill } from '@/types'
import { getCategory } from '@/utils/skills'
import { StatusBadge } from './StatusBadge'
import { TechIcon } from './TechIcon'

export function SkillCard({ skill, onOpen }: { skill: Skill; onOpen: (skill: Skill) => void }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(skill)}
      aria-haspopup="dialog"
      className="border-border bg-surface shadow-soft hover:shadow-lift flex h-full w-full flex-col rounded-2xl border p-5 text-left transition duration-200 hover:-translate-y-0.5"
    >
      <span className="flex items-start justify-between gap-3">
        <span className="bg-accent-soft text-accent flex size-11 items-center justify-center rounded-xl">
          <TechIcon name={skill.icon} />
        </span>
        <StatusBadge status={skill.status} />
      </span>
      <span className="mt-4 block text-base font-semibold">{skill.name}</span>
      <span className="text-muted block font-mono text-xs">
        {getCategory(skill.category)?.label}
      </span>
      <span className="text-muted mt-2 block text-sm">{skill.description}</span>
      <span className="text-accent mt-auto pt-4 text-xs font-medium">View details</span>
    </button>
  )
}
