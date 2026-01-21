import { useState } from 'react'
import { Target, Palette, Package, MessageCircle, TrendingUp, Award } from 'lucide-react'
import type { BrandRulesStepProps } from '@/../product/sections/influencer-designer/types'

export function BrandRulesStep({ data, onUpdate }: BrandRulesStepProps) {
  const [visualStandards, setVisualStandards] = useState(data?.visualStandards || '')
  const [messagingPriorities, setMessagingPriorities] = useState(data?.messagingPriorities || '')
  const [productFocus, setProductFocus] = useState(data?.productFocus || '')
  const [ctaStyle, setCtaStyle] = useState(data?.ctaStyle || '')
  const [postingIntent, setPostingIntent] = useState(data?.postingIntent || '')
  const [marketingGoals, setMarketingGoals] = useState(data?.marketingGoals || '')

  const handleContinue = () => {
    onUpdate?.({
      visualStandards,
      messagingPriorities,
      productFocus,
      ctaStyle,
      postingIntent,
      marketingGoals,
    })
  }

  const fields = [
    {
      label: 'Visual Standards',
      value: visualStandards,
      setValue: setVisualStandards,
      icon: Palette,
      placeholder:
        'e.g., Bright natural lighting, outdoor settings, vibrant color palette with fuchsia and cyan accents...',
      description: 'Define the visual aesthetic and composition guidelines',
    },
    {
      label: 'Messaging Priorities',
      value: messagingPriorities,
      setValue: setMessagingPriorities,
      icon: MessageCircle,
      placeholder:
        'e.g., Empower followers to take action, normalize struggle, celebrate small wins...',
      description: 'Core messages and themes to emphasize in content',
    },
    {
      label: 'Product Focus',
      value: productFocus,
      setValue: setProductFocus,
      icon: Package,
      placeholder: 'e.g., Workout programs, activewear, fitness tech, wellness apps...',
      description: 'Types of products and services to feature or promote',
    },
    {
      label: 'CTA Style',
      value: ctaStyle,
      setValue: setCtaStyle,
      icon: Target,
      placeholder: 'e.g., Direct and motivating (Join me, Let\'s do this, Start today)...',
      description: 'How calls-to-action should be phrased and presented',
    },
    {
      label: 'Posting Intent',
      value: postingIntent,
      setValue: setPostingIntent,
      icon: TrendingUp,
      placeholder:
        'e.g., Build engaged community, drive program enrollment, inspire daily action...',
      description: 'Primary goals for content publishing strategy',
    },
    {
      label: 'Marketing Goals',
      value: marketingGoals,
      setValue: setMarketingGoals,
      icon: Award,
      placeholder:
        'e.g., Increase program sign-ups by 30%, grow engaged follower base, establish authority in sustainable fitness...',
      description: 'Measurable business objectives and success metrics',
    },
  ]

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-fuchsia-50 to-cyan-50 dark:from-fuchsia-950/20 dark:to-cyan-950/20 rounded-xl p-6 border border-fuchsia-200 dark:border-fuchsia-800">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-2">
          Brand Operating System
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          These rules become the influencer's strategic foundation, guiding every content decision
          and ensuring consistency with business goals.
        </p>
      </div>

      {fields.map((field) => {
        const Icon = field.icon
        return (
          <div
            key={field.label}
            className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800"
          >
            <div className="flex items-start gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-fuchsia-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
                <Icon className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <h4 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-1">
                  {field.label}
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-400">{field.description}</p>
              </div>
            </div>

            <textarea
              value={field.value}
              onChange={(e) => field.setValue(e.target.value)}
              placeholder={field.placeholder}
              rows={3}
              className="w-full px-4 py-3 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:border-fuchsia-500 dark:focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-500/20 transition-all resize-none"
            />
          </div>
        )
      })}
    </div>
  )
}
