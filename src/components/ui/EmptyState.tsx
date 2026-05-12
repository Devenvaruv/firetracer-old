import type { ReactNode } from 'react'
import { Card } from './Card'

type EmptyStateProps = {
  title: string
  description: string
  icon?: ReactNode
}

export function EmptyState({ title, description, icon }: EmptyStateProps) {
  return (
    <Card className="border-dashed border-slate-200 bg-slate-50/70 text-center">
      <div className="mx-auto flex max-w-md flex-col items-center gap-3 py-6">
        {icon ? (
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-ember-600 shadow-sm">
            {icon}
          </div>
        ) : null}
        <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
        <p className="text-sm leading-6 text-slate-500">{description}</p>
      </div>
    </Card>
  )
}
