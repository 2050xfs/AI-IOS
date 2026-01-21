import type { Influencer } from '@/../product/sections/influencer-designer/types'

interface StatusBadgeProps {
  status: Influencer['status']
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const statusConfig = {
    active: {
      label: 'Active',
      className: 'bg-gradient-to-r from-fuchsia-500 to-cyan-500 text-white shadow-lg shadow-fuchsia-500/50',
      dotClassName: 'bg-white',
    },
    draft: {
      label: 'Draft',
      className: 'bg-slate-800/80 backdrop-blur-sm text-slate-300 border border-slate-600',
      dotClassName: 'bg-slate-400',
    },
    paused: {
      label: 'Paused',
      className: 'bg-amber-500/90 backdrop-blur-sm text-amber-950 border border-amber-400',
      dotClassName: 'bg-amber-950',
    },
    archived: {
      label: 'Archived',
      className: 'bg-slate-700/80 backdrop-blur-sm text-slate-400 border border-slate-600',
      dotClassName: 'bg-slate-500',
    },
  }

  const config = statusConfig[status]

  return (
    <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${config.className}`}>
      <div className={`w-1.5 h-1.5 rounded-full ${config.dotClassName} ${status === 'active' ? 'animate-pulse' : ''}`} />
      <span>{config.label}</span>
    </div>
  )
}
