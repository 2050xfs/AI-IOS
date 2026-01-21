import type { ContentFiltersProps } from '@/../product/sections/content-studio/types'
import { Image, Video, Layers, Film, Play, X } from 'lucide-react'

const FORMAT_ICONS = {
  'static-image': Image,
  'video': Video,
  'carousel': Layers,
  'reel': Film,
  'tiktok': Play
}

const FORMAT_LABELS = {
  'static-image': 'Image',
  'video': 'Video',
  'carousel': 'Carousel',
  'reel': 'Reel',
  'tiktok': 'TikTok'
}

const STATUS_COLORS = {
  'draft': 'border-slate-600 text-slate-400 hover:border-slate-500',
  'approved': 'border-cyan-600 text-cyan-400 hover:border-cyan-500',
  'scheduled': 'border-fuchsia-600 text-fuchsia-400 hover:border-fuchsia-500',
  'published': 'border-emerald-600 text-emerald-400 hover:border-emerald-500'
}

export function ContentFilters({
  formatTypes,
  statuses,
  selectedFormat,
  selectedStatus,
  onFilterFormat,
  onFilterStatus
}: ContentFiltersProps) {
  const hasActiveFilters = selectedFormat || selectedStatus

  return (
    <div className="flex flex-col gap-4 mb-6">
      {/* Format Filter */}
      <div>
        <label className="text-sm font-medium text-slate-400 mb-2 block">
          Filter by Format
        </label>
        <div className="flex flex-wrap gap-2">
          {formatTypes.map(format => {
            const Icon = FORMAT_ICONS[format]
            const isSelected = selectedFormat === format

            return (
              <button
                key={format}
                onClick={() => onFilterFormat?.(isSelected ? undefined : format)}
                className={`
                  flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all text-sm
                  ${isSelected
                    ? 'bg-gradient-to-r from-fuchsia-600 to-cyan-600 text-white shadow-md'
                    : 'bg-slate-900/50 text-slate-400 hover:bg-slate-900 hover:text-slate-300 border border-slate-800'
                  }
                `}
              >
                <Icon className="w-4 h-4" />
                {FORMAT_LABELS[format]}
                {isSelected && <X className="w-3 h-3" />}
              </button>
            )
          })}
        </div>
      </div>

      {/* Status Filter */}
      <div>
        <label className="text-sm font-medium text-slate-400 mb-2 block">
          Filter by Status
        </label>
        <div className="flex flex-wrap gap-2">
          {statuses.map(status => {
            const isSelected = selectedStatus === status

            return (
              <button
                key={status}
                onClick={() => onFilterStatus?.(isSelected ? undefined : status)}
                className={`
                  flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all text-sm capitalize border-2
                  ${isSelected
                    ? 'bg-gradient-to-r from-fuchsia-600 to-cyan-600 text-white shadow-md border-transparent'
                    : `bg-slate-900/50 ${STATUS_COLORS[status]}`
                  }
                `}
              >
                {status}
                {isSelected && <X className="w-3 h-3" />}
              </button>
            )
          })}
        </div>
      </div>

      {/* Clear Filters */}
      {hasActiveFilters && (
        <button
          onClick={() => {
            onFilterFormat?.(undefined)
            onFilterStatus?.(undefined)
          }}
          className="self-start flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-400 hover:text-slate-300 transition-colors"
        >
          <X className="w-4 h-4" />
          Clear all filters
        </button>
      )}
    </div>
  )
}
