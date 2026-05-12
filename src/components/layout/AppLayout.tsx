import { useEffect, useState, type ReactNode } from 'react'
import { api } from '../../services/api'
import type { Company, User, UserRole } from '../../types'
import { Sidebar } from './Sidebar'
import { Topbar } from './Topbar'

type AppLayoutProps = {
  role: UserRole
  children: ReactNode
}

export function AppLayout({ role, children }: AppLayoutProps) {
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [currentCompany, setCurrentCompany] = useState<Company | null>(null)
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  useEffect(() => {
    let ignore = false

    const loadContext = async () => {
      const context = await api.getRoleContext(role)

      if (!ignore) {
        setCurrentUser(context.user)
        setCurrentCompany(context.company)
      }
    }

    void loadContext()

    return () => {
      ignore = true
    }
  }, [role])

  return (
    <div className="min-h-screen">
      <div className="mx-auto grid min-h-screen max-w-[1540px] lg:grid-cols-[280px_1fr]">
        <Sidebar role={role} open={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
        <div className="min-w-0 px-4 py-4 sm:px-6 lg:px-8 lg:py-6">
          <Topbar
            role={role}
            currentUser={currentUser}
            currentCompany={currentCompany}
            onMenuOpen={() => setIsSidebarOpen(true)}
          />
          <main className="pb-10">{children}</main>
        </div>
      </div>
    </div>
  )
}
