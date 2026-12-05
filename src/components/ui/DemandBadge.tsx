import type { DemandLevel } from '../../types'
import { DEMAND_LEVEL_LABEL } from '../../types'

interface DemandBadgeProps {
  level: DemandLevel
}

const LEVEL_STYLE: Record<DemandLevel, string> = {
  alta: 'bg-red-100 text-red-700 border-red-200',
  media: 'bg-amber-100 text-amber-700 border-amber-200',
  baixa: 'bg-emerald-100 text-emerald-700 border-emerald-200',
}

export function DemandBadge({ level }: DemandBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${LEVEL_STYLE[level]}`}
    >
      {DEMAND_LEVEL_LABEL[level]}
    </span>
  )
}
