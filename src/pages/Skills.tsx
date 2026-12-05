import { useCallback, useMemo, useState } from 'react'
import { Badge } from '@/components/common/Badge'
import { Card } from '@/components/common/Card'
import { Container } from '@/components/common/Container'
import { PageHeader } from '@/components/common/PageHeader'
import { PageMeta } from '@/components/common/PageMeta'
import { SkillCard } from '@/components/skills/SkillCard'
import { SkillFilters } from '@/components/skills/SkillFilters'
import { SkillModal } from '@/components/skills/SkillModal'
import { StatusBadge } from '@/components/skills/StatusBadge'
import { learning } from '@/data/learning'
import { categories, skills } from '@/data/skills'
import type { Skill } from '@/types'
import { filterSkills, type FilterId } from '@/utils/skills'

export default function Skills() {
  const [filter, setFilter] = useState<FilterId>('all')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<Skill | null>(null)
  const close = useCallback(() => setSelected(null), [])

  const visible = useMemo(() => filterSkills(skills, filter, query), [filter, query])

  return (
    <>
      <PageMeta
        title="Skills"
        description="Cloud, DevOps and development skills, with practical experience clearly separated from foundational knowledge."
      />
      <PageHeader
        title="My Engineering Toolkit"
        subtitle="Technologies, infrastructure, automation, and engineering capabilities."
      />
      <Container className="py-10">
        <SkillFilters filter={filter} query={query} onFilter={setFilter} onQuery={setQuery} />

        <dl className="mt-6 grid gap-3 text-sm sm:grid-cols-3">
          {(
            [
              ['Practical Experience', 'Used in the projects listed in my CV.'],
              ['Foundational Knowledge', 'Studied and practised, without project use claimed.'],
              ['Currently Learning', 'Actively studying right now.'],
            ] as const
          ).map(([status, text]) => (
            <div key={status} className="border-border rounded-xl border p-3">
              <dt>
                <StatusBadge status={status} />
              </dt>
              <dd className="text-muted mt-2">{text}</dd>
            </div>
          ))}
        </dl>

        <p role="status" className="text-muted mt-8 text-sm">
          {visible.length} {visible.length === 1 ? 'technology' : 'technologies'} shown
        </p>

        {visible.length === 0 && (
          <p className="border-border text-muted mt-6 rounded-2xl border border-dashed p-8 text-center">
            No technologies match your search. Try a different term or clear the filter.
          </p>
        )}

        {categories.map((cat, index) => {
          const items = visible.filter((s) => s.category === cat.id)
          if (items.length === 0) return null
          return (
            <section key={cat.id} aria-labelledby={`cat-${cat.id}`} className="mt-10">
              <h2 id={`cat-${cat.id}`} className="mb-4 text-lg font-semibold">
                <span className="text-accent mr-2 font-mono text-sm">
                  {String(index + 1).padStart(2, '0')}
                </span>
                {cat.label}
              </h2>
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((s) => (
                  <li key={s.id}>
                    <SkillCard skill={s} onOpen={setSelected} />
                  </li>
                ))}
              </ul>
            </section>
          )
        })}

        <section aria-labelledby="journey-title" className="mt-16">
          <h2 id="journey-title" className="text-2xl font-semibold tracking-tight">
            Continuous Learning Journey
          </h2>
          <p className="text-muted mt-2 max-w-2xl">
            I am continuously expanding my Cloud &amp; DevOps engineering knowledge.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {learning.map((l) => (
              <Card key={l.id}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-muted font-mono text-xs">{l.area}</p>
                    <h3 className="mt-1 font-semibold">{l.topic}</h3>
                  </div>
                  <Badge tone="warning">{l.status}</Badge>
                </div>
                <p className="text-muted mt-3 text-sm">{l.description}</p>
              </Card>
            ))}
          </div>
        </section>
      </Container>

      {selected && <SkillModal skill={selected} onClose={close} />}
    </>
  )
}
