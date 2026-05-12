import { complianceCaseWorkflow } from '../../data/mockComplianceCases'
import type { ComplianceCaseWorkflowStage } from '../../types'
import { cn } from '../../utils/cn'

type CaseStateTrackerProps = {
  workflowStage: ComplianceCaseWorkflowStage
}

export function CaseStateTracker({ workflowStage }: CaseStateTrackerProps) {
  const activeIndex = complianceCaseWorkflow.findIndex((step) => step.id === workflowStage)

  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-7">
        {complianceCaseWorkflow.map((step, index) => {
          const isComplete = index < activeIndex
          const isActive = index === activeIndex

          return (
            <div
              key={step.id}
              className={cn(
                'rounded-[24px] border p-4 transition',
                isComplete
                  ? 'border-emerald-200 bg-emerald-50/80'
                  : isActive
                    ? 'border-slate-950 bg-slate-950 text-white shadow-[0_16px_30px_rgba(15,23,42,0.18)]'
                    : 'border-stone-200 bg-stone-50/70',
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <span
                  className={cn(
                    'flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold',
                    isComplete
                      ? 'bg-emerald-600 text-white'
                      : isActive
                        ? 'bg-white text-slate-950'
                        : 'bg-white text-slate-400',
                  )}
                >
                  {index + 1}
                </span>
                <span
                  className={cn(
                    'text-[11px] font-semibold uppercase tracking-[0.16em]',
                    isActive ? 'text-white/70' : 'text-slate-400',
                  )}
                >
                  {isActive ? 'Current' : isComplete ? 'Done' : 'Pending'}
                </span>
              </div>
              <p
                className={cn(
                  'mt-4 text-sm font-semibold leading-6',
                  isActive ? 'text-white' : 'text-slate-900',
                )}
              >
                {step.label}
              </p>
            </div>
          )
        })}
    </div>
  )
}
