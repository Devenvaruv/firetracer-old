import { useState } from 'react'
import type { Severity } from '../../types'
import { Button } from '../ui/Button'

type DeficiencyFormValues = {
  title: string
  severity: Severity
  recommendedAction: string
  responsibleParty: string
  dueDate: string
}

type DeficiencyFormProps = {
  onSubmit: (values: DeficiencyFormValues) => Promise<void> | void
}

const initialValues: DeficiencyFormValues = {
  title: '',
  severity: 'medium',
  recommendedAction: '',
  responsibleParty: 'Property Manager',
  dueDate: '2026-05-20',
}

export function DeficiencyForm({ onSubmit }: DeficiencyFormProps) {
  const [values, setValues] = useState<DeficiencyFormValues>(initialValues)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (field: keyof DeficiencyFormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }))
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsSubmitting(true)

    try {
      await onSubmit(values)
      setValues(initialValues)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div>
        <label className="mb-2 block text-sm font-semibold text-slate-900" htmlFor="title">
          Title
        </label>
        <input
          id="title"
          value={values.title}
          onChange={(event) => handleChange('title', event.target.value)}
          className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-ember-400"
          placeholder="Fire alarm panel showing trouble signal"
          required
        />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-900" htmlFor="severity">
            Severity
          </label>
          <select
            id="severity"
            value={values.severity}
            onChange={(event) => handleChange('severity', event.target.value)}
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-ember-400"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="critical">Critical</option>
          </select>
        </div>
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-900" htmlFor="dueDate">
            Due date
          </label>
          <input
            id="dueDate"
            type="date"
            value={values.dueDate}
            onChange={(event) => handleChange('dueDate', event.target.value)}
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-ember-400"
            required
          />
        </div>
      </div>
      <div>
        <label className="mb-2 block text-sm font-semibold text-slate-900" htmlFor="responsibleParty">
          Responsible party
        </label>
        <input
          id="responsibleParty"
          value={values.responsibleParty}
          onChange={(event) => handleChange('responsibleParty', event.target.value)}
          className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-ember-400"
          placeholder="Property Manager"
          required
        />
      </div>
      <div>
        <label className="mb-2 block text-sm font-semibold text-slate-900" htmlFor="recommendedAction">
          Recommended action
        </label>
        <textarea
          id="recommendedAction"
          value={values.recommendedAction}
          onChange={(event) => handleChange('recommendedAction', event.target.value)}
          className="min-h-[120px] w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm leading-6 text-slate-900 outline-none transition focus:border-ember-400"
          placeholder="Describe the repair, follow-up evidence, and responsible team."
          required
        />
      </div>
      <Button className="w-full" disabled={isSubmitting} type="submit">
        {isSubmitting ? 'Adding deficiency...' : 'Add deficiency'}
      </Button>
    </form>
  )
}
