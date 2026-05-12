import { Building2, FileCheck2, ShieldCheck, Wrench } from 'lucide-react'
import type { Property } from '../../types'
import { formatDate, formatSquareFeet } from '../../utils/format'
import { StatusPill } from '../ui/StatusPill'

type PropertySummaryProps = {
  property: Property
  ownerCompanyName: string
  contractorCompanyName: string
  insuranceCompanyName: string
}

export function PropertySummary({
  property,
  ownerCompanyName,
  contractorCompanyName,
  insuranceCompanyName,
}: PropertySummaryProps) {
  return (
    <div className="surface-card p-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="eyebrow">{property.buildingType}</p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-slate-950">
            {property.name}
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            {property.address}, {property.city}, {property.state}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <StatusPill status={property.status} />
          <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-center">
            <p className="text-xs uppercase tracking-[0.14em] text-slate-400">Score</p>
            <p className="mt-1 text-2xl font-semibold text-slate-950">{property.complianceScore}</p>
          </div>
        </div>
      </div>

      <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        <SummaryItem icon={Building2} label="Building size" value={formatSquareFeet(property.squareFootage)} />
        <SummaryItem icon={FileCheck2} label="Last inspection" value={formatDate(property.lastInspectionDate)} />
        <SummaryItem icon={Wrench} label="Contractor" value={contractorCompanyName} />
        <SummaryItem icon={ShieldCheck} label="Insurance" value={insuranceCompanyName} />
        <SummaryItem icon={Building2} label="Owner" value={ownerCompanyName} />
        <SummaryItem icon={Wrench} label="Open deficiencies" value={`${property.openDeficiencyCount}`} />
        <SummaryItem icon={Wrench} label="Overdue actions" value={`${property.overdueActionCount}`} />
        <SummaryItem icon={FileCheck2} label="Next inspection" value={formatDate(property.nextInspectionDate)} />
      </div>
    </div>
  )
}

function SummaryItem({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Building2
  label: string
  value: string
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
      <div className="flex items-center gap-2 text-slate-500">
        <Icon className="h-4 w-4 text-ember-600" />
        <span className="text-sm font-medium">{label}</span>
      </div>
      <p className="mt-3 text-base font-semibold text-slate-950">{value}</p>
    </div>
  )
}
