import { Heart, Zap, Shield, Users } from 'lucide-react'
import type { PersonalityTraits } from '@/../product/sections/influencer-designer/types'

interface TraitIndicatorsProps {
  personality: PersonalityTraits
}

export function TraitIndicators({ personality }: TraitIndicatorsProps) {
  const traits = [
    {
      name: 'Confidence',
      value: personality.confidence,
      icon: Zap,
      color: 'fuchsia',
    },
    {
      name: 'Warmth',
      value: personality.warmth,
      icon: Heart,
      color: 'pink',
    },
    {
      name: 'Authority',
      value: personality.authority,
      icon: Shield,
      color: 'purple',
    },
    {
      name: 'Relatability',
      value: personality.relatability,
      icon: Users,
      color: 'cyan',
    },
  ]

  return (
    <div className="space-y-2">
      {traits.map((trait) => {
        const Icon = trait.icon
        const percentage = trait.value

        return (
          <div key={trait.name} className="flex items-center gap-2">
            <div className={`flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-md bg-${trait.color}-100 dark:bg-${trait.color}-950/30`}>
              <Icon className={`w-3.5 h-3.5 text-${trait.color}-600 dark:text-${trait.color}-400`} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  {trait.name}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {percentage}
                </span>
              </div>
              <div className="h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                <div
                  className={`h-full bg-gradient-to-r from-${trait.color}-500 to-${trait.color}-600 transition-all duration-500 rounded-full`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
