import { useEffect, type ReactNode } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from '../components/layout/AppLayout'
import { ComplianceCaseDetailPage } from '../pages/cases/ComplianceCaseDetailPage'
import { ContractorDashboard } from '../pages/contractor/ContractorDashboard'
import { InsuranceDashboard } from '../pages/insurance/InsuranceDashboard'
import { LoginPage } from '../pages/LoginPage'
import { OwnerDashboard } from '../pages/owner/OwnerDashboard'
import type { UserRole } from '../types'
import { getActiveRole, setActiveRole } from '../utils/session'

type RoleShellProps = {
  role: UserRole
  children: ReactNode
}

function RoleShell({ role, children }: RoleShellProps) {
  useEffect(() => {
    setActiveRole(role)
  }, [role])

  return <AppLayout role={role}>{children}</AppLayout>
}

function CaseShell() {
  const role = getActiveRole()

  return (
    <RoleShell role={role}>
      <ComplianceCaseDetailPage role={role} />
    </RoleShell>
  )
}

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<LoginPage />} />
      <Route
        path="/owner/dashboard"
        element={
          <RoleShell role="owner">
            <OwnerDashboard />
          </RoleShell>
        }
      />
      <Route
        path="/contractor/dashboard"
        element={
          <RoleShell role="contractor">
            <ContractorDashboard />
          </RoleShell>
        }
      />
      <Route
        path="/insurance/dashboard"
        element={
          <RoleShell role="insurance">
            <InsuranceDashboard />
          </RoleShell>
        }
      />
      <Route path="/cases/:caseId" element={<CaseShell />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}
