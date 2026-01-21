// Design tokens: fuchsia (primary), cyan (secondary), slate (neutral)
// Typography: Space Grotesk (headings), Inter (body)

import { Plus } from 'lucide-react'
import type { InfluencerDesignerProps } from '@/../product/sections/influencer-designer/types'
import { InfluencerCard } from './InfluencerCard'

export function InfluencerList({
  influencers,
  onView,
  onEdit,
  onDelete,
  onDuplicate,
  onCreate,
}: InfluencerDesignerProps) {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-6 md:p-8 lg:p-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 md:mb-12">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-3">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-fuchsia-600 via-fuchsia-500 to-cyan-500 bg-clip-text text-transparent mb-2">
                Influencer Designer
              </h1>
              <p className="text-slate-600 dark:text-slate-400 text-lg">
                Engineer AI influencers with precision and intent
              </p>
            </div>
            <button
              onClick={() => onCreate?.()}
              className="group relative px-6 py-3 bg-gradient-to-r from-fuchsia-600 to-fuchsia-700 hover:from-fuchsia-500 hover:to-fuchsia-600 text-white font-semibold rounded-xl transition-all shadow-lg hover:shadow-fuchsia-500/50 hover:shadow-xl flex items-center gap-2 whitespace-nowrap"
            >
              <Plus className="w-5 h-5" />
              <span>Create New Influencer</span>
              <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-fuchsia-400 to-cyan-400 opacity-0 group-hover:opacity-20 blur-xl transition-opacity" />
            </button>
          </div>

          {/* Stats */}
          <div className="flex gap-6 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-gradient-to-r from-fuchsia-500 to-cyan-500" />
              <span className="text-slate-600 dark:text-slate-400">
                {influencers.filter(i => i.status === 'active').length} Active
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-slate-400 dark:bg-slate-600" />
              <span className="text-slate-600 dark:text-slate-400">
                {influencers.filter(i => i.status === 'draft').length} Draft
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-700" />
              <span className="text-slate-600 dark:text-slate-400">
                {influencers.length} Total
              </span>
            </div>
          </div>
        </div>

        {/* Influencer Grid */}
        {influencers.length === 0 ? (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-fuchsia-100 to-cyan-100 dark:from-fuchsia-950/30 dark:to-cyan-950/30 mb-4">
              <Plus className="w-10 h-10 text-fuchsia-600 dark:text-fuchsia-400" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-2">
              No influencers yet
            </h3>
            <p className="text-slate-600 dark:text-slate-400 mb-6">
              Create your first AI influencer to get started
            </p>
            <button
              onClick={() => onCreate?.()}
              className="px-6 py-3 bg-gradient-to-r from-fuchsia-600 to-fuchsia-700 hover:from-fuchsia-500 hover:to-fuchsia-600 text-white font-semibold rounded-xl transition-all shadow-lg hover:shadow-fuchsia-500/50"
            >
              Create New Influencer
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {influencers.map((influencer) => (
              <InfluencerCard
                key={influencer.id}
                influencer={influencer}
                onView={() => onView?.(influencer.id)}
                onEdit={() => onEdit?.(influencer.id)}
                onDelete={() => onDelete?.(influencer.id)}
                onDuplicate={() => onDuplicate?.(influencer.id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
