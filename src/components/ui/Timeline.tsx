import {
  BellRing,
  ClipboardCheck,
  FileCheck2,
  FileSearch,
  ShieldAlert,
  UploadCloud,
} from 'lucide-react'
import type { TimelineEvent } from '../../types'
import { formatDateTime } from '../../utils/format'
import { EmptyState } from './EmptyState'

type TimelineProps = {
  events: TimelineEvent[]
}

const eventIcons = {
  inspection: ClipboardCheck,
  finding: ShieldAlert,
  notification: BellRing,
  evidence: UploadCloud,
  review: FileSearch,
  verification: FileCheck2,
  request: BellRing,
}

export function Timeline({ events }: TimelineProps) {
  if (events.length === 0) {
    return (
      <EmptyState
        title="No timeline activity yet"
        description="Events will appear here as inspections, deficiencies, and document reviews move through the workflow."
      />
    )
  }

  return (
    <div className="space-y-4">
      {events.map((event) => {
        const Icon = eventIcons[event.eventType]

        return (
          <div key={event.id} className="flex gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
              <Icon className="h-4 w-4" />
            </div>
            <div className="flex-1 border-b border-slate-100 pb-4 last:border-b-0 last:pb-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-sm font-semibold text-slate-900">{event.title}</h4>
                <span className="text-xs text-slate-400">{formatDateTime(event.timestamp)}</span>
              </div>
              <p className="mt-1 text-sm text-slate-500">
                {event.actor} / {event.actorRole}
              </p>
              <p className="mt-1.5 text-sm leading-6 text-slate-500">{event.description}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
