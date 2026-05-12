import {
  AlertTriangle,
  ArrowRight,
  ClipboardList,
  Flame,
  ShieldCheck,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { buttonStyles } from '../components/ui/Button'
import { api } from '../services/api'
import type { UserRole } from '../types'
import { setActiveRole } from '../utils/session'

type LoginStats = {
  openCases: number
  ownerAction: number
  insuranceReview: number
}

const roleCards: Array<{
  role: UserRole
  title: string
  description: string
  route: string
  icon: typeof ClipboardList
}> = [
  {
    role: 'owner',
    title: 'Owner',
    description: 'See action required, evidence missing, and which fire safety risk still belongs to your team.',
    route: '/owner/dashboard',
    icon: AlertTriangle,
  },
  {
    role: 'contractor',
    title: 'Contractor',
    description: 'Turn field findings into accountable compliance cases with timestamps and owner routing.',
    route: '/contractor/dashboard',
    icon: ClipboardList,
  },
  {
    role: 'insurance',
    title: 'Insurance',
    description: 'Review unresolved fire safety risk before it turns into a claim or coverage dispute.',
    route: '/insurance/dashboard',
    icon: ShieldCheck,
  },
]

export function LoginPage() {
  const navigate = useNavigate()
  const [stats, setStats] = useState<LoginStats>({
    openCases: 0,
    ownerAction: 0,
    insuranceReview: 0,
  })

  useEffect(() => {
    let ignore = false

    const loadStats = async () => {
      const cases = await api.getComplianceCases()

      if (!ignore) {
        setStats({
          openCases: cases.filter((item) => item.workflowStage !== 'closed').length,
          ownerAction: cases.filter((item) => item.nextActionRole === 'owner').length,
          insuranceReview: cases.filter((item) =>
            ['evidence_submitted', 'insurance_review'].includes(item.workflowStage),
          ).length,
        })
      }
    }

    void loadStats()

    return () => {
      ignore = true
    }
  }, [])

  const handleRoleSelect = (role: UserRole, route: string) => {
    setActiveRole(role)
    navigate(route)
  }

  return (
    <div className="min-h-screen">
      <div className="mx-auto grid min-h-screen max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-16">
        <section className="rounded-[36px] border border-stone-200/80 bg-slate-950 px-6 py-8 text-white shadow-[0_28px_80px_rgba(15,23,42,0.18)] sm:px-8 sm:py-10">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 to-rose-600 text-white shadow-[0_14px_30px_rgba(244,114,33,0.35)]">
            <Flame className="h-6 w-6" />
          </div>
          <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400">
            FireTrace
          </p>
          <h1 className="mt-3 max-w-2xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Turn inspection findings into accountable compliance cases.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300">
            FireTrace makes unresolved fire safety risk visible by showing what was found, who owns the next action, what proof is missing, and how the case moved from discovery to closure.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <StatTile label="Open risks" value={stats.openCases} dark />
            <StatTile label="Owner action required" value={stats.ownerAction} dark />
            <StatTile label="Insurance review" value={stats.insuranceReview} dark />
          </div>

          <div className="mt-8 rounded-[28px] border border-slate-800 bg-slate-900/80 p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              Demo story
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <FlowStep title="Deficiency found" body="Contractor records the fire safety issue in the field." />
              <FlowStep title="Owner action required" body="Owner is assigned a deadline and proof requirements." />
              <FlowStep title="Evidence submitted" body="Mock proof of correction is uploaded into the case." />
              <FlowStep title="Risk closed" body="Insurance reviews the evidence and closes the case." />
            </div>
          </div>
        </section>

        <section className="surface-card p-5 sm:p-6">
          <div className="border-b border-stone-100 pb-5">
            <p className="eyebrow">Choose a role</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">
              Open the queue that matters to you
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Each role sees the same case from a different operational angle.
            </p>
          </div>

          <div className="mt-5 space-y-3">
            {roleCards.map(({ role, title, description, route, icon: Icon }) => (
              <button
                key={role}
                type="button"
                onClick={() => handleRoleSelect(role, route)}
                className="group flex w-full items-start justify-between gap-4 rounded-[24px] border border-stone-200 bg-stone-50/70 p-5 text-left transition hover:border-stone-300 hover:bg-white"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-slate-700 shadow-sm">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-950">{title}</h3>
                    <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">{description}</p>
                  </div>
                </div>
                <span
                  className={buttonStyles({
                    variant: 'secondary',
                    size: 'sm',
                    className: 'shrink-0 self-center',
                  })}
                >
                  Open
                  <ArrowRight className="ml-2 h-4 w-4" />
                </span>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

function FlowStep({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-[20px] border border-slate-800 bg-slate-950/50 p-4">
      <p className="text-sm font-semibold text-white">{title}</p>
      <p className="mt-2 text-sm leading-6 text-slate-400">{body}</p>
    </div>
  )
}

function StatTile({
  label,
  value,
  dark = false,
}: {
  label: string
  value: number
  dark?: boolean
}) {
  return (
    <div
      className={
        dark
          ? 'rounded-[22px] border border-slate-800 bg-slate-900/70 p-4'
          : 'surface-card p-5 text-center'
      }
    >
      <p className={dark ? 'text-sm font-medium text-slate-400' : 'text-sm font-medium text-slate-500'}>
        {label}
      </p>
      <p className={dark ? 'mt-2 text-3xl font-semibold tracking-tight text-white' : 'mt-2 text-3xl font-semibold tracking-tight text-slate-950'}>
        {value}
      </p>
    </div>
  )
}
