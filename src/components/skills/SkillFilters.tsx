import { Search } from 'lucide-react'
import { filters, type FilterId } from '@/utils/skills'

interface Props {
  filter: FilterId
  query: string
  onFilter: (f: FilterId) => void
  onQuery: (q: string) => void
}

export function SkillFilters({ filter, query, onFilter, onQuery }: Props) {
  return (
    <div className="space-y-4">
      <div className="relative max-w-md">
        <label htmlFor="skill-search" className="sr-only">
          Search technologies
        </label>
        <Search
          className="text-muted pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2"
          aria-hidden="true"
        />
        <input
          id="skill-search"
          type="search"
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          placeholder="Search technologies, e.g. Docker or IAM"
          className="border-border bg-surface placeholder:text-muted w-full rounded-xl border py-2.5 pr-3 pl-9 text-sm"
        />
      </div>
      <div role="group" aria-label="Filter by area" className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={filter === f.id}
            onClick={() => onFilter(f.id)}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
              filter === f.id
                ? 'border-accent bg-accent text-on-accent'
                : 'border-border bg-surface text-muted hover:text-fg'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>
    </div>
  )
}
