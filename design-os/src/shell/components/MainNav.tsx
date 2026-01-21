import type { NavigationItem } from './AppShell'

interface MainNavProps {
  items: NavigationItem[]
  onNavigate?: (href: string) => void
}

export function MainNav({ items, onNavigate }: MainNavProps) {
  return (
    <nav className="px-3 space-y-1">
      {items.map((item) => {
        const Icon = item.icon
        const isActive = item.isActive

        return (
          <button
            key={item.href}
            onClick={() => onNavigate?.(item.href)}
            className={`
              w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all
              ${
                isActive
                  ? 'bg-fuchsia-50 dark:bg-fuchsia-950/30 text-fuchsia-700 dark:text-fuchsia-400 shadow-sm'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-cyan-600 dark:hover:text-cyan-400'
              }
            `}
          >
            {Icon && (
              <Icon
                className={`w-5 h-5 ${
                  isActive
                    ? 'text-fuchsia-600 dark:text-fuchsia-400'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              />
            )}
            <span>{item.label}</span>
          </button>
        )
      })}
    </nav>
  )
}
