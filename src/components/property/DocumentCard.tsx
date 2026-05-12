import { Eye, FileText } from 'lucide-react'
import type { DocumentRecord } from '../../types'
import { formatDateTime } from '../../utils/format'
import { Button } from '../ui/Button'
import { StatusPill } from '../ui/StatusPill'

type DocumentCardProps = {
  document: DocumentRecord
  onView: (document: DocumentRecord) => void
}

export function DocumentCard({ document, onView }: DocumentCardProps) {
  return (
    <article className="rounded-xl border border-slate-200 bg-slate-50 p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="rounded-xl bg-white p-3 text-ember-600 shadow-sm">
            <FileText className="h-5 w-5" />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-slate-950">{document.name}</h4>
            <p className="mt-1 text-sm text-slate-500">{document.summary}</p>
          </div>
        </div>
        <StatusPill status={document.type} />
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs uppercase tracking-[0.14em] text-slate-400">
          {formatDateTime(document.uploadedAt)} / {document.uploadedBy}
        </div>
        <Button size="sm" variant="secondary" onClick={() => onView(document)}>
          <Eye className="mr-2 h-4 w-4" />
          View
        </Button>
      </div>
    </article>
  )
}
