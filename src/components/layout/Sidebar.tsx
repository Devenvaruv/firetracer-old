import {
  AlertTriangle,
  ClipboardList,
  Flame,
  FolderKanban,
  ShieldCheck,
  X,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { MAIN_DEMO_CASE_ID } from '../../data/mockComplianceCases'
import type { UserRole } from '../../types'
import { cn } from '../../utils/cn'
import { Button } from '../ui/Button'

type SidebarProps = {
  role: UserRole
  open: boolean
  onClose: () => void
}

type NavItem = {
  href: string
  label: string
  detail: string
  icon: typeof AlertTriangle
}

const roleNav: Record<UserRole, NavItem[]> = {
  owner: [
    {
      href: '/owner/dashboard',
      label: 'Action Required Queue',
      detail: 'Open owner obligations',
      icon: AlertTriangle,
    },
    {
      href: `/cases/${MAIN_DEMO_CASE_ID}`,
      label: 'FT-1042',
      detail: 'Critical compliance case',
      icon: FolderKanban,
    },
  ],
  contractor: [
    {
      href: '/contractor/dashboard',
      label: 'Inspection Findings Queue',
      detail: 'Open contractor workflow',
      icon: ClipboardList,
    },
    {
      href: `/cases/${MAIN_DEMO_CASE_ID}`,
      label: 'FT-1042',
      detail: 'Case created from inspection',
      icon: FolderKanban,
    },
  ],
  insurance: [
    {
      href: '/insurance/dashboard',
      label: 'Insured Risk Queue',
      detail: 'Unresolved insured risk',
      icon: ShieldCheck,
    },
    {
      href: `/cases/${MAIN_DEMO_CASE_ID}`,
      label: 'FT-1042',
      detail: 'Case awaiting evidence',
      icon: FolderKanban,
    },
  ],
}

export function Sidebar({ role, open, onClose }: SidebarProps) {
  const items = roleNav[role]

  return (
    <>
      <div
        className={cn(
          'fixed inset-0 z-30 bg-slate-950/35 transition lg:hidden',
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0',
        )}
        onClick={onClose}
      />
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-40 flex w-[280px] max-w-[85vw] flex-col border-r border-slate-800 bg-slate-950 p-5 text-slate-200 shadow-xl transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0',
          open ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <div className="flex items-center justify-between">
          <NavLink to="/login" className="flex items-center gap-3" onClick={onClose}>
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 to-rose-600 text-white shadow-[0_12px_30px_rgba(244,114,33,0.3)]">
              <Flame className="h-5 w-5" />
            </div>
            <div>
              <p className="text-lg font-semibold tracking-tight text-white">FireTrace</p>
              <p className="text-sm text-slate-400">Compliance case workflow</p>
            </div>
          </NavLink>
          <Button className="lg:hidden" variant="ghost" size="sm" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>

        <div className="mt-8 rounded-[24px] border border-slate-800 bg-slate-900/80 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
            Workspace
          </p>
          <p className="mt-2 text-sm font-medium text-white">{role}</p>
          <p className="mt-2 text-sm leading-6 text-slate-400">
            Open risk, next owner, and audit trail in one place.
          </p>
        </div>

        <nav className="mt-4 space-y-1.5">
          {items.map(({ href, label, detail, icon: Icon }) => (
            <NavLink
              key={href}
              to={href}
              onClick={onClose}
              className={({ isActive }) =>
                cn(
                  'flex items-start gap-3 rounded-2xl px-3 py-3 transition',
                  isActive
                    ? 'bg-slate-100 text-slate-950'
                    : 'text-slate-300 hover:bg-slate-900 hover:text-white',
                )
              }
            >
              {({ isActive }) => (
                <>
                  <div
                    className={cn(
                      'mt-0.5 flex h-9 w-9 items-center justify-center rounded-xl',
                      isActive ? 'bg-white text-slate-900' : 'bg-slate-800 text-slate-300',
                    )}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{label}</p>
                    <p className={cn('mt-1 text-sm', isActive ? 'text-slate-500' : 'text-slate-400')}>
                      {detail}
                    </p>
                  </div>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto border-t border-slate-800 pt-4">
          <NavLink
            to="/login"
            onClick={onClose}
            className="flex items-center justify-between rounded-2xl px-3 py-3 text-sm font-medium text-slate-300 hover:bg-slate-900 hover:text-white"
          >
            <span>Switch role</span>
            <span className="text-slate-500">/login</span>
          </NavLink>
        </div>
      </aside>
    </>
  )
}
