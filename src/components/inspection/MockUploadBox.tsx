import { useState } from 'react'
import type { DocumentType } from '../../types'
import { Button } from '../ui/Button'

type MockUploadBoxProps = {
  onUpload: (payload: { name: string; type: DocumentType; summary: string }) => Promise<void> | void
}

export function MockUploadBox({ onUpload }: MockUploadBoxProps) {
  const [name, setName] = useState('Mission Alarm Follow-up Photo.jpg')
  const [type, setType] = useState<DocumentType>('photo_evidence')
  const [summary, setSummary] = useState('Field photo or report attached from the contractor workflow.')
  const [isUploading, setIsUploading] = useState(false)

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsUploading(true)

    try {
      await onUpload({ name, type, summary })
      setName('Owner Repair Invoice.pdf')
      setType('repair_invoice')
      setSummary('Uploaded proof of repair for stakeholder review.')
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <form className="space-y-4 rounded-[24px] border border-dashed border-slate-300 bg-slate-50 p-5" onSubmit={handleSubmit}>
      <div>
        <label className="mb-2 block text-sm font-semibold text-slate-900" htmlFor="uploadName">
          Mock file name
        </label>
        <input
          id="uploadName"
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-ember-400"
          required
        />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-900" htmlFor="uploadType">
            Document type
          </label>
          <select
            id="uploadType"
            value={type}
            onChange={(event) => setType(event.target.value as DocumentType)}
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-ember-400"
          >
            <option value="photo_evidence">Photo Evidence</option>
            <option value="inspection_report">Inspection Report</option>
            <option value="repair_invoice">Repair Invoice</option>
            <option value="service_certificate">Service Certificate</option>
            <option value="maintenance_record">Maintenance Record</option>
          </select>
        </div>
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-900" htmlFor="uploadSummary">
            Summary
          </label>
          <input
            id="uploadSummary"
            value={summary}
            onChange={(event) => setSummary(event.target.value)}
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-ember-400"
            required
          />
        </div>
      </div>
      <Button className="w-full" type="submit" variant="secondary" disabled={isUploading}>
        {isUploading ? 'Uploading...' : 'Mock upload document'}
      </Button>
    </form>
  )
}
