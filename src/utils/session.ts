import type { UserRole } from '../types'

const ACTIVE_ROLE_KEY = 'firetrace.activeRole'

const isRole = (value: string | null): value is UserRole =>
  value === 'owner' || value === 'contractor' || value === 'insurance'

export const setActiveRole = (role: UserRole) => {
  if (typeof window === 'undefined') {
    return
  }

  window.localStorage.setItem(ACTIVE_ROLE_KEY, role)
}

export const getActiveRole = (): UserRole => {
  if (typeof window === 'undefined') {
    return 'owner'
  }

  const storedValue = window.localStorage.getItem(ACTIVE_ROLE_KEY)
  return isRole(storedValue) ? storedValue : 'owner'
}
