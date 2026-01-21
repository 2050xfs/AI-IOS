import { Edit2, Trash2, Copy, Eye } from 'lucide-react'
import type { Influencer } from '@/../product/sections/influencer-designer/types'
import { StatusBadge } from './StatusBadge'
import { TraitIndicators } from './TraitIndicators'

interface InfluencerCardProps {
  influencer: Influencer
  onView?: () => void
  onEdit?: () => void
  onDelete?: () => void
  onDuplicate?: () => void
}

export function InfluencerCard({
  influencer,
  onView,
  onEdit,
  onDelete,
  onDuplicate,
}: InfluencerCardProps) {
  return (
    <div className="group relative bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-200 dark:border-slate-800 hover:border-fuchsia-500/50 dark:hover:border-fuchsia-500/50">
      {/* Holographic glow effect on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500/0 via-cyan-500/0 to-fuchsia-500/0 group-hover:from-fuchsia-500/10 group-hover:via-cyan-500/10 group-hover:to-fuchsia-500/10 transition-all duration-500 pointer-events-none" />

      {/* Foundation Image */}
      <div className="relative aspect-[3/4] overflow-hidden bg-slate-100 dark:bg-slate-800">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
          style={{
            backgroundImage: `url(${influencer.visualIdentity.foundationImageUrl})`,
          }}
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />

        {/* Status Badge */}
        <div className="absolute top-3 left-3">
          <StatusBadge status={influencer.status} />
        </div>

        {/* Quick Actions */}
        <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={(e) => {
              e.stopPropagation()
              onView?.()
            }}
            className="p-2 bg-slate-900/80 backdrop-blur-sm hover:bg-fuchsia-600 text-white rounded-lg transition-colors"
            title="View Details"
          >
            <Eye className="w-4 h-4" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation()
              onDuplicate?.()
            }}
            className="p-2 bg-slate-900/80 backdrop-blur-sm hover:bg-cyan-600 text-white rounded-lg transition-colors"
            title="Duplicate"
          >
            <Copy className="w-4 h-4" />
          </button>
        </div>

        {/* Name & Niche (overlaid on image) */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="text-xl font-bold text-white mb-1 drop-shadow-lg">
            {influencer.name}
          </h3>
          <p className="text-sm text-cyan-300 font-medium drop-shadow-lg">
            {influencer.niche}
          </p>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-4 relative z-10">
        {/* Personality Traits */}
        <TraitIndicators personality={influencer.personality} />

        {/* Actions */}
        <div className="flex gap-2 mt-4">
          <button
            onClick={onEdit}
            className="flex-1 px-4 py-2.5 bg-gradient-to-r from-fuchsia-600 to-fuchsia-700 hover:from-fuchsia-500 hover:to-fuchsia-600 text-white font-medium rounded-lg transition-all shadow-sm hover:shadow-md flex items-center justify-center gap-2"
          >
            <Edit2 className="w-4 h-4" />
            <span>Edit</span>
          </button>
          <button
            onClick={onDelete}
            className="px-4 py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-red-50 dark:hover:bg-red-950/30 text-slate-700 dark:text-slate-300 hover:text-red-600 dark:hover:text-red-400 font-medium rounded-lg transition-all flex items-center justify-center"
            title="Delete"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
