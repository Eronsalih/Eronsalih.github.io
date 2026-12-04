import { categories } from '@/data/skills'
import type { Skill, SkillGroup } from '@/types'

export type FilterId = 'all' | SkillGroup | 'learning'

export const filters: { id: FilterId; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'devops', label: 'DevOps' },
  { id: 'cloud', label: 'Cloud' },
  { id: 'development', label: 'Development' },
  { id: 'databases', label: 'Databases' },
  { id: 'learning', label: 'Currently Learning' },
]

export function getCategory(id: string) {
  return categories.find((c) => c.id === id)
}

/** Pure function so it can be unit-tested without rendering anything. */
export function filterSkills(list: Skill[], filter: FilterId, query: string): Skill[] {
  const q = query.trim().toLowerCase()
  return list.filter((skill) => {
    if (filter === 'learning') {
      if (skill.status !== 'Currently Learning') return false
    } else if (filter !== 'all' && getCategory(skill.category)?.group !== filter) {
      return false
    }
    if (!q) return true
    const haystack = [
      skill.name,
      skill.description,
      skill.status,
      getCategory(skill.category)?.label ?? '',
      ...skill.topics,
    ]
      .join(' ')
      .toLowerCase()
    return haystack.includes(q)
  })
}
