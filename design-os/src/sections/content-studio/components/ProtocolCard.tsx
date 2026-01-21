import type { ProtocolCardProps } from '@/../product/sections/content-studio/types'
import { Play, Edit3, Trash2, Zap, Clock, Image, Video, Layers, Film, Play as PlayIcon, Sparkles } from 'lucide-react'

const FREQUENCY_ICONS = {
  'daily': Clock,
  'weekly': Clock,
  'monthly': Clock,
  'campaign-burst': Zap
}

const FREQUENCY_COLORS = {
  'daily': 'text-emerald-400 bg-emerald-500/20',
  'weekly': 'text-cyan-400 bg-cyan-500/20',
  'monthly': 'text-fuchsia-400 bg-fuchsia-500/20',
  'campaign-burst': 'text-amber-400 bg-amber-500/20'
}

const FORMAT_ICONS = {
  'static-image': Image,
  'video': Video,
  'carousel': Layers,
  'reel': Film,
  'tiktok': PlayIcon,
  'mixed': Sparkles
}

export function ProtocolCard({
  protocol,
  onActivate,
  onEdit,
  onDelete
}: ProtocolCardProps) {
  const FrequencyIcon = FREQUENCY_ICONS[protocol.frequency]
  const FormatIcon = FORMAT_ICONS[protocol.formatType]

  return (
    <div className={`
      group relative bg-slate-900/50 border rounded-xl overflow-hidden transition-all
      ${protocol.isActive
        ? 'border-fuchsia-500/50 shadow-lg shadow-fuchsia-500/10'
        : 'border-slate-800 hover:border-slate-700'
      }
    `}>
      {/* Active Indicator */}
      {protocol.isActive && (
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-fuchsia-600 to-cyan-600" />
      )}

      <div className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 className="font-bold text-white mb-1 group-hover:text-fuchsia-400 transition-colors">
              {protocol.name}
            </h3>
            <p className="text-sm text-slate-400 line-clamp-2">
              {protocol.description}
            </p>
          </div>

          {protocol.isActive && (
            <div className="flex items-center gap-1.5 px-2 py-1 bg-gradient-to-r from-fuchsia-600 to-cyan-600 text-white rounded-lg text-xs font-bold ml-3">
              <Zap className="w-3 h-3" />
              Active
            </div>
          )}
        </div>

        {/* Metadata */}
        <div className="flex flex-wrap gap-2 mb-4">
          {/* Frequency */}
          <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium ${FREQUENCY_COLORS[protocol.frequency]}`}>
            <FrequencyIcon className="w-3.5 h-3.5" />
            <span className="capitalize">{protocol.frequency.replace('-', ' ')}</span>
          </div>

          {/* Format */}
          <div className="flex items-center gap-1.5 px-2.5 py-1 bg-slate-800 text-slate-300 rounded-lg text-xs font-medium">
            <FormatIcon className="w-3.5 h-3.5" />
            <span className="capitalize">{protocol.formatType.replace('-', ' ')}</span>
          </div>
        </div>

        {/* Content Theme */}
        <div className="mb-4">
          <div className="text-xs font-medium text-slate-500 mb-1">Theme</div>
          <div className="text-sm text-slate-300">{protocol.contentTheme}</div>
        </div>

        {/* Target Influencers Count */}
        <div className="text-xs text-slate-500 mb-4">
          {protocol.targetInfluencers.length} influencer{protocol.targetInfluencers.length !== 1 ? 's' : ''} targeted
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          {!protocol.isActive ? (
            <button
              onClick={onActivate}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-fuchsia-600 to-cyan-600 text-white rounded-lg font-medium hover:shadow-lg hover:shadow-fuchsia-500/25 transition-all text-sm"
            >
              <Play className="w-4 h-4" />
              Activate
            </button>
          ) : (
            <button
              onClick={onActivate}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-slate-800 text-slate-300 rounded-lg font-medium hover:bg-slate-700 transition-colors text-sm"
            >
              <Play className="w-4 h-4" />
              Deactivate
            </button>
          )}

          <button
            onClick={() => onEdit?.({})}
            className="px-3 py-2 bg-slate-800 text-slate-300 rounded-lg hover:bg-slate-700 transition-colors"
            title="Edit Protocol"
          >
            <Edit3 className="w-4 h-4" />
          </button>

          <button
            onClick={onDelete}
            className="px-3 py-2 bg-slate-800 text-red-400 rounded-lg hover:bg-red-950/50 transition-colors"
            title="Delete Protocol"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
