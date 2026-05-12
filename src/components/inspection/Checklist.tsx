import { CheckCircle2, Circle, XCircle } from 'lucide-react'
import type { ChecklistItem } from '../../types'
import { cn } from '../../utils/cn'

type ChecklistProps = {
  items: ChecklistItem[]
  onToggle: (itemId: string) => void
}

export function Checklist({ items, onToggle }: ChecklistProps) {
  const completedCount = items.filter((item) => item.status !== 'not_checked').length

  return (
    <div>
      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">
          Checklist progress
        </p>
        <p className="text-sm font-semibold text-slate-900">
          {completedCount} of {items.length} completed
        </p>
      </div>
      <div className="space-y-3">
        {items.map((item) => {
          const icon =
            item.status === 'pass' ? (
              <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            ) : item.status === 'fail' ? (
              <XCircle className="h-5 w-5 text-rose-600" />
            ) : (
              <Circle className="h-5 w-5 text-slate-300" />
            )

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onToggle(item.id)}
              className={cn(
                'flex w-full items-center gap-4 rounded-[22px] border px-4 py-4 text-left transition',
                item.status === 'pass'
                  ? 'border-emerald-200 bg-emerald-50/80'
                  : item.status === 'fail'
                    ? 'border-rose-200 bg-rose-50/80'
                    : 'border-slate-200 bg-white hover:border-slate-300',
              )}
            >
              {icon}
              <div>
                <p className="text-sm font-semibold text-slate-900">{item.label}</p>
                <p className="mt-1 text-sm text-slate-500">
                  Tap to cycle through pass, fail, and not checked.
                </p>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
