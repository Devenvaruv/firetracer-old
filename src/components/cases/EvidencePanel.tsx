import type { ComplianceCase } from '../../types'
import { formatDateTime } from '../../utils/format'
import { Card } from '../ui/Card'

type EvidencePanelProps = {
  complianceCase: ComplianceCase
}

export function EvidencePanel({ complianceCase }: EvidencePanelProps) {
  const missingEvidence = complianceCase.evidenceRequired.filter(
    (requirement) =>
      !complianceCase.evidenceSubmitted.some(
        (submission) => submission.requirement === requirement,
      ),
  )

  return (
    <Card title="Required Evidence" description="What is still missing and what has already been uploaded.">
      <div className="space-y-5">
        <section>
          <p className="text-xs uppercase tracking-[0.14em] text-slate-400">Evidence missing</p>
          {missingEvidence.length > 0 ? (
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              {missingEvidence.map((item) => (
                <li key={item} className="soft-panel px-4 py-3 font-medium text-slate-700">
                  {item}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-sm text-slate-600">No missing evidence.</p>
          )}
        </section>

        <section>
          <p className="text-xs uppercase tracking-[0.14em] text-slate-400">Evidence submitted</p>
          {complianceCase.evidenceSubmitted.length > 0 ? (
            <div className="mt-3 space-y-3">
              {complianceCase.evidenceSubmitted.map((item) => (
                <div key={item.id} className="rounded-[22px] border border-stone-200 bg-stone-50/80 p-4">
                  <p className="text-sm font-semibold text-slate-950">{item.fileName}</p>
                  <p className="mt-1 text-sm text-slate-500">{item.requirement}</p>
                  <p className="mt-2 text-sm text-slate-600">{item.summary}</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.14em] text-slate-400">
                    {item.uploadedBy} / {formatDateTime(item.uploadedAt)}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-3 text-sm text-slate-600">No proof of correction has been submitted.</p>
          )}
        </section>
      </div>
    </Card>
  )
}
