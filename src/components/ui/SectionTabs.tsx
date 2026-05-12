import { cn } from '../../utils/cn'

type SectionTab = {
  id: string
  label: string
  count?: number
}

type SectionTabsProps = {
  tabs: SectionTab[]
  activeTab: string
  onChange: (tabId: string) => void
  className?: string
}

export function SectionTabs({
  tabs,
  activeTab,
  onChange,
  className,
}: SectionTabsProps) {
  return (
    <div
      className={cn(
        'inline-flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-1',
        className,
      )}
    >
      {tabs.map((tab) => {
        const active = tab.id === activeTab

        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            className={cn(
              'inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition',
              active
                ? 'bg-white text-slate-950 shadow-sm'
                : 'text-slate-500 hover:bg-white hover:text-slate-900',
            )}
          >
            <span>{tab.label}</span>
            {typeof tab.count === 'number' ? (
              <span
                className={cn(
                  'rounded-full px-2 py-0.5 text-xs',
                  active ? 'bg-slate-100 text-slate-700' : 'bg-white text-slate-500',
                )}
              >
                {tab.count}
              </span>
            ) : null}
          </button>
        )
      })}
    </div>
  )
}
