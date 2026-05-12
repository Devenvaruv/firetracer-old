import { ArrowRight, CalendarDays, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Inspection, Property } from '../../types'
import { formatDateTime } from '../../utils/format'
import { buttonStyles } from '../ui/Button'
import { StatusPill } from '../ui/StatusPill'

type InspectionCardProps = {
  inspection: Inspection
  property: Property
}

export function InspectionCard({ inspection, property }: InspectionCardProps) {
  return (
    <article className="surface-card flex h-full flex-col p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold tracking-tight text-slate-950">{inspection.type}</h3>
          <p className="mt-1 text-sm text-slate-500">{property.name}</p>
          <p className="mt-1 text-sm text-slate-500">{inspection.codeReference}</p>
        </div>
        <div className="flex flex-col gap-2">
          <StatusPill status={inspection.priority} />
          <StatusPill status={inspection.status} />
        </div>
      </div>

      <div className="mt-4 space-y-2.5 text-sm text-slate-500">
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4 text-ember-600" />
          <span>
            {property.address}, {property.city}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <CalendarDays className="h-4 w-4 text-ember-600" />
          <span>{formatDateTime(inspection.scheduledDate)}</span>
        </div>
      </div>

      <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
        <p className="text-sm leading-6 text-slate-600">{inspection.notes}</p>
      </div>

      <div className="mt-5">
        <Link
          to={`/inspection/${inspection.id}`}
          className={buttonStyles({ variant: 'secondary', size: 'sm', className: 'w-full' })}
        >
          {inspection.status === 'completed' ? 'View inspection' : 'Start inspection'}
          <ArrowRight className="ml-2 h-4 w-4" />
        </Link>
      </div>
    </article>
  )
}
