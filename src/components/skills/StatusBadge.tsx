import { Badge, type BadgeTone } from '@/components/common/Badge'
import type { SkillStatus } from '@/types'

const tone: Record<SkillStatus, BadgeTone> = {
  'Practical Experience': 'success',
  'Foundational Knowledge': 'info',
  'Currently Learning': 'warning',
}

// The status is always spelled out in text, never conveyed by colour alone.
export function StatusBadge({ status }: { status: SkillStatus }) {
  return <Badge tone={tone[status]}>{status}</Badge>
}
