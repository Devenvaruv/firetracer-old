import { Menu } from 'lucide-react'
import type { Company, User, UserRole } from '../../types'
import { DEMO_TODAY, formatDate, formatStatusLabel } from '../../utils/format'
import { Button } from '../ui/Button'

type TopbarProps = {
  role: UserRole
  currentUser: User | null
  currentCompany: Company | null
  onMenuOpen: () => void
}

export function Topbar({
  role,
  currentUser,
  currentCompany,
  onMenuOpen,
}: TopbarProps) {
  return (
    <header className="mb-6 flex flex-col gap-3 rounded-[24px] border border-stone-200/80 bg-white/78 px-4 py-3 backdrop-blur sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3">
        <Button className="lg:hidden" variant="secondary" size="sm" onClick={onMenuOpen}>
          <Menu className="h-4 w-4" />
        </Button>
        <div>
          <p className="text-sm font-semibold text-slate-900">
            {currentCompany?.name ?? 'FireTrace'}
          </p>
          <p className="text-sm text-slate-500">
            {currentUser?.name ?? 'Loading user'} / {formatStatusLabel(role)} workspace
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 text-sm text-slate-500">
        <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-slate-600">
          Demo date {formatDate(DEMO_TODAY)}
        </span>
      </div>
    </header>
  )
}
