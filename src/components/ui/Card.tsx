import type { ReactNode } from 'react'
import { cn } from '../../utils/cn'

type CardProps = {
  title?: string
  description?: string
  children: ReactNode
  className?: string
}

export function Card({ title, description, children, className }: CardProps) {
  return (
    <section className={cn('surface-card p-5 sm:p-6', className)}>
      {(title || description) && (
        <header className="mb-5 border-b border-stone-100 pb-4">
          {title ? <h3 className="section-heading">{title}</h3> : null}
          {description ? <p className="mt-1 text-sm text-slate-500">{description}</p> : null}
        </header>
      )}
      {children}
    </section>
  )
}
