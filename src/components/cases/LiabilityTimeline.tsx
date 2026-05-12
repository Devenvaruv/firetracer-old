import type { ComplianceCaseTimelineEvent } from '../../types'
import { formatDateTime } from '../../utils/format'
import { Card } from '../ui/Card'
import { EmptyState } from '../ui/EmptyState'

type LiabilityTimelineProps = {
  events: ComplianceCaseTimelineEvent[]
}

export function LiabilityTimeline({ events }: LiabilityTimelineProps) {
  return (
    <Card title="Liability Timeline" description="A timestamped audit trail from discovery to resolution.">
      {events.length === 0 ? (
        <EmptyState
          title="No audit trail yet"
          description="Timeline entries will appear here as the compliance case moves through the workflow."
        />
      ) : (
        <div className="space-y-4">
          {events.map((event, index) => (
            <div key={event.id} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-rose-600" />
                {index < events.length - 1 ? (
                  <div className="mt-2 h-full w-px bg-stone-200" />
                ) : null}
              </div>
              <div className="flex-1 rounded-[22px] border border-stone-200 bg-stone-50/80 p-4">
                <p className="text-sm font-semibold text-slate-950">
                  {formatDateTime(event.timestamp)}
                </p>
                <p className="mt-2 text-sm font-semibold text-slate-900">{event.title}</p>
                <p className="mt-1 text-sm text-slate-500">
                  {event.actor} / {event.actorRole}
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-600">{event.description}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  )
}
