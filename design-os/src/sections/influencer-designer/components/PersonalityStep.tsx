import { useState } from 'react'
import { Zap, Heart, Shield, Users } from 'lucide-react'
import type { PersonalityStepProps } from '@/../product/sections/influencer-designer/types'

export function PersonalityStep({ data, onUpdate }: PersonalityStepProps) {
  const [confidence, setConfidence] = useState(data?.confidence || 50)
  const [warmth, setWarmth] = useState(data?.warmth || 50)
  const [authority, setAuthority] = useState(data?.authority || 50)
  const [relatability, setRelatability] = useState(data?.relatability || 50)
  const [humorStyle, setHumorStyle] = useState(data?.humorStyle || '')
  const [emotionalTone, setEmotionalTone] = useState(data?.emotionalTone || '')
  const [behavioralNotes, setBehavioralNotes] = useState(data?.behavioralNotes || '')

  const handleContinue = () => {
    onUpdate?.({
      confidence,
      warmth,
      authority,
      relatability,
      humorStyle,
      emotionalTone,
      behavioralNotes,
    })
  }

  const traits = [
    {
      label: 'Confidence',
      value: confidence,
      setValue: setConfidence,
      icon: Zap,
      color: 'fuchsia',
      lowLabel: 'Reserved',
      highLabel: 'Bold',
    },
    {
      label: 'Warmth',
      value: warmth,
      setValue: setWarmth,
      icon: Heart,
      color: 'pink',
      lowLabel: 'Cool',
      highLabel: 'Warm',
    },
    {
      label: 'Authority',
      value: authority,
      setValue: setAuthority,
      icon: Shield,
      color: 'purple',
      lowLabel: 'Casual',
      highLabel: 'Authoritative',
    },
    {
      label: 'Relatability',
      value: relatability,
      setValue: setRelatability,
      icon: Users,
      color: 'cyan',
      lowLabel: 'Elite',
      highLabel: 'Relatable',
    },
  ]

  return (
    <div className="space-y-6">
      {/* Trait Sliders */}
      <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-6">
          Core Personality Traits
        </h3>

        <div className="space-y-8">
          {traits.map((trait) => {
            const Icon = trait.icon
            return (
              <div key={trait.label}>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-br from-${trait.color}-500 to-${trait.color}-600 flex items-center justify-center`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-slate-100">
                        {trait.label}
                      </p>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        {trait.lowLabel} → {trait.highLabel}
                      </p>
                    </div>
                  </div>
                  <span className="text-2xl font-bold bg-gradient-to-r from-fuchsia-600 to-cyan-500 bg-clip-text text-transparent">
                    {trait.value}
                  </span>
                </div>

                <div className="relative">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={trait.value}
                    onChange={(e) => trait.setValue(Number(e.target.value))}
                    className="w-full h-3 rounded-full appearance-none cursor-pointer
                      bg-slate-200 dark:bg-slate-800
                      [&::-webkit-slider-thumb]:appearance-none
                      [&::-webkit-slider-thumb]:w-6
                      [&::-webkit-slider-thumb]:h-6
                      [&::-webkit-slider-thumb]:rounded-full
                      [&::-webkit-slider-thumb]:bg-gradient-to-br
                      [&::-webkit-slider-thumb]:from-fuchsia-500
                      [&::-webkit-slider-thumb]:to-cyan-500
                      [&::-webkit-slider-thumb]:shadow-lg
                      [&::-webkit-slider-thumb]:shadow-fuchsia-500/50
                      [&::-webkit-slider-thumb]:cursor-pointer
                      [&::-webkit-slider-thumb]:transition-all
                      [&::-webkit-slider-thumb]:hover:scale-110
                      [&::-moz-range-thumb]:w-6
                      [&::-moz-range-thumb]:h-6
                      [&::-moz-range-thumb]:rounded-full
                      [&::-moz-range-thumb]:bg-gradient-to-br
                      [&::-moz-range-thumb]:from-fuchsia-500
                      [&::-moz-range-thumb]:to-cyan-500
                      [&::-moz-range-thumb]:border-0
                      [&::-moz-range-thumb]:shadow-lg
                      [&::-moz-range-thumb]:shadow-fuchsia-500/50
                      [&::-moz-range-thumb]:cursor-pointer
                      [&::-moz-range-thumb]:transition-all
                      [&::-moz-range-thumb]:hover:scale-110"
                    style={{
                      background: `linear-gradient(to right,
                        rgb(217 70 239) 0%,
                        rgb(6 182 212) ${trait.value}%,
                        rgb(226 232 240) ${trait.value}%,
                        rgb(226 232 240) 100%)`
                    }}
                  />
                  <div className="flex justify-between mt-1 px-1">
                    <span className="text-xs text-slate-400">{trait.lowLabel}</span>
                    <span className="text-xs text-slate-400">{trait.highLabel}</span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Text Inputs */}
      <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">
          Nuanced Personality Elements
        </h3>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Humor Style
            </label>
            <input
              type="text"
              value={humorStyle}
              onChange={(e) => setHumorStyle(e.target.value)}
              placeholder="e.g., Self-deprecating and witty, Playful and energetic"
              className="w-full px-4 py-2.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:border-fuchsia-500 dark:focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-500/20 transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Emotional Tone
            </label>
            <input
              type="text"
              value={emotionalTone}
              onChange={(e) => setEmotionalTone(e.target.value)}
              placeholder="e.g., Uplifting and motivational, Calm and thoughtful"
              className="w-full px-4 py-2.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:border-fuchsia-500 dark:focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-500/20 transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Behavioral Notes
            </label>
            <textarea
              value={behavioralNotes}
              onChange={(e) => setBehavioralNotes(e.target.value)}
              placeholder="Describe how this influencer communicates, shares stories, and engages with their audience..."
              rows={4}
              className="w-full px-4 py-3 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:border-fuchsia-500 dark:focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-500/20 transition-all resize-none"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
