import type { InfluencerSelectorProps } from '@/../product/sections/content-studio/types'
import { User, Check } from 'lucide-react'

export function InfluencerSelector({
  influencers,
  selectedInfluencerId,
  onSelect
}: InfluencerSelectorProps) {
  return (
    <div className="flex flex-col gap-3">
      <label className="text-sm font-medium text-slate-400">
        Select Influencer
      </label>
      <div className="flex gap-3 overflow-x-auto pb-2">
        {/* All Influencers Option */}
        <button
          onClick={() => onSelect?.(undefined as any)}
          className={`
            flex items-center gap-3 px-5 py-3 rounded-xl font-medium transition-all whitespace-nowrap flex-shrink-0
            ${!selectedInfluencerId
              ? 'bg-gradient-to-r from-fuchsia-600 to-cyan-600 text-white shadow-lg shadow-fuchsia-500/25 border-2 border-transparent'
              : 'bg-slate-900/50 text-slate-300 hover:bg-slate-900 border-2 border-slate-800 hover:border-slate-700'
            }
          `}
        >
          <div className={`
            w-10 h-10 rounded-lg flex items-center justify-center
            ${!selectedInfluencerId
              ? 'bg-white/20'
              : 'bg-slate-800'
            }
          `}>
            <User className="w-5 h-5" />
          </div>
          <span>All Influencers</span>
          {!selectedInfluencerId && (
            <Check className="w-5 h-5" />
          )}
        </button>

        {/* Individual Influencers */}
        {influencers.map(influencer => {
          const isSelected = selectedInfluencerId === influencer.id

          return (
            <button
              key={influencer.id}
              onClick={() => onSelect?.(influencer.id)}
              className={`
                flex items-center gap-3 px-5 py-3 rounded-xl font-medium transition-all whitespace-nowrap flex-shrink-0
                ${isSelected
                  ? 'bg-gradient-to-r from-fuchsia-600 to-cyan-600 text-white shadow-lg shadow-fuchsia-500/25 border-2 border-transparent'
                  : 'bg-slate-900/50 text-slate-300 hover:bg-slate-900 border-2 border-slate-800 hover:border-slate-700'
                }
              `}
            >
              {/* Avatar */}
              {influencer.avatarUrl ? (
                <img
                  src={influencer.avatarUrl}
                  alt={influencer.name}
                  className="w-10 h-10 rounded-lg object-cover"
                />
              ) : (
                <div className={`
                  w-10 h-10 rounded-lg flex items-center justify-center font-bold
                  ${isSelected
                    ? 'bg-white/20 text-white'
                    : 'bg-slate-800 text-slate-400'
                  }
                `}>
                  {influencer.name.charAt(0)}
                </div>
              )}

              <span>{influencer.name}</span>

              {isSelected && (
                <Check className="w-5 h-5" />
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
