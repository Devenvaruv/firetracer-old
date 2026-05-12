import { ArrowRight, Building2, CalendarClock, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Property } from '../../types'
import { formatDate, formatSquareFeet } from '../../utils/format'
import { buttonStyles } from '../ui/Button'
import { StatusPill } from '../ui/StatusPill'

type PropertyCardProps = {
  property: Property
}

export function PropertyCard({ property }: PropertyCardProps) {
  return (
    <article className="surface-card flex h-full flex-col p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold tracking-tight text-slate-950">{property.name}</h3>
          <p className="mt-1 text-sm text-slate-500">{property.buildingType}</p>
        </div>
        <StatusPill status={property.status} />
      </div>

      <div className="mt-4 space-y-2.5 text-sm text-slate-500">
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4 text-ember-600" />
          <span>
            {property.address}, {property.city}, {property.state}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Building2 className="h-4 w-4 text-ember-600" />
          <span>{formatSquareFeet(property.squareFootage)}</span>
        </div>
        <div className="flex items-center gap-2">
          <CalendarClock className="h-4 w-4 text-ember-600" />
          <span>Next inspection {formatDate(property.nextInspectionDate)}</span>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 text-center">
        <div>
          <p className="text-xs uppercase tracking-[0.14em] text-slate-400">Score</p>
          <p className="mt-1.5 text-xl font-semibold text-slate-950">{property.complianceScore}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.14em] text-slate-400">Open</p>
          <p className="mt-1.5 text-xl font-semibold text-slate-950">{property.openDeficiencyCount}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.14em] text-slate-400">Overdue</p>
          <p className="mt-1.5 text-xl font-semibold text-slate-950">{property.overdueActionCount}</p>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between text-sm text-slate-500">
        <span>Last inspection {formatDate(property.lastInspectionDate)}</span>
        <Link
          to={`/property/${property.id}`}
          className={buttonStyles({ variant: 'secondary', size: 'sm' })}
        >
          View record
          <ArrowRight className="ml-2 h-4 w-4" />
        </Link>
      </div>
    </article>
  )
}
