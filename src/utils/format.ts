import type {
  ComplianceCaseWorkflowStage,
  DeficiencyStatus,
  PropertyStatus,
  Severity,
} from '../types'

export const DEMO_TODAY = '2026-05-11'

const fullDateFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
})

const dateTimeFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
})

export const formatDate = (value: string) => fullDateFormatter.format(new Date(value))

export const formatDateTime = (value: string) =>
  dateTimeFormatter.format(new Date(value))

export const formatNumber = (value: number) =>
  new Intl.NumberFormat('en-US').format(value)

export const formatSquareFeet = (value: number) =>
  `${formatNumber(value)} sq ft`

export const startOfDay = (value: string) => new Date(`${value}T00:00:00`)

export const isPastDate = (value: string) =>
  startOfDay(value) < startOfDay(DEMO_TODAY)

export const isSameDay = (left: string, right: string) =>
  left.slice(0, 10) === right.slice(0, 10)

export const daysUntil = (value: string) => {
  const milliseconds =
    startOfDay(value.slice(0, 10)).getTime() - startOfDay(DEMO_TODAY).getTime()

  return Math.round(milliseconds / (1000 * 60 * 60 * 24))
}

export const formatStatusLabel = (value: string) =>
  value
    .split('_')
    .map((token) => token.charAt(0).toUpperCase() + token.slice(1))
    .join(' ')

export const getPropertyStatusLabel = (value: PropertyStatus) =>
  formatStatusLabel(value)

export const getSeverityLabel = (value: Severity) =>
  value.charAt(0).toUpperCase() + value.slice(1)

export const getDeficiencyStatusLabel = (value: DeficiencyStatus) =>
  formatStatusLabel(value)

export const getWorkflowStageLabel = (value: ComplianceCaseWorkflowStage) =>
  formatStatusLabel(value)
