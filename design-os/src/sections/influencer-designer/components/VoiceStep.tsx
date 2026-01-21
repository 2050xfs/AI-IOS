import { useState } from 'react'
import { MessageSquare } from 'lucide-react'
import type { VoiceStepProps, VoiceSettings } from '@/../product/sections/influencer-designer/types'

export function VoiceStep({ data, onUpdate }: VoiceStepProps) {
  const [formalityLevel, setFormalityLevel] = useState<VoiceSettings['formalityLevel']>(
    data?.formalityLevel || 'casual'
  )
  const [pacing, setPacing] = useState<VoiceSettings['pacing']>(data?.pacing || 'conversational')
  const [slangUsage, setSlangUsage] = useState(data?.slangUsage || false)
  const [culturalReferences, setCulturalReferences] = useState(data?.culturalReferences || '')
  const [exampleCaption, setExampleCaption] = useState(data?.exampleCaption || '')

  const handleContinue = () => {
    onUpdate?.({
      formalityLevel,
      pacing,
      slangUsage,
      culturalReferences,
      exampleCaption,
    })
  }

  return (
    <div className="space-y-6">
      {/* Voice Settings */}
      <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-6">
          Voice & Language Settings
        </h3>

        <div className="space-y-6">
          {/* Formality Level */}
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
              Formality Level
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { value: 'very-casual', label: 'Very Casual', emoji: '😎' },
                { value: 'casual', label: 'Casual', emoji: '🙂' },
                { value: 'professional', label: 'Professional', emoji: '💼' },
                { value: 'formal', label: 'Formal', emoji: '🎩' },
              ].map((option) => (
                <button
                  key={option.value}
                  onClick={() => setFormalityLevel(option.value as VoiceSettings['formalityLevel'])}
                  className={`
                    px-4 py-3 rounded-lg border-2 transition-all text-center
                    ${
                      formalityLevel === option.value
                        ? 'border-fuchsia-500 bg-fuchsia-50 dark:bg-fuchsia-950/30 text-fuchsia-700 dark:text-fuchsia-400'
                        : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 text-slate-700 dark:text-slate-300'
                    }
                  `}
                >
                  <div className="text-2xl mb-1">{option.emoji}</div>
                  <div className="text-sm font-medium">{option.label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Pacing */}
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Pacing
            </label>
            <select
              value={pacing}
              onChange={(e) => setPacing(e.target.value as VoiceSettings['pacing'])}
              className="w-full px-4 py-2.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:border-fuchsia-500 dark:focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-500/20 transition-all"
            >
              <option value="energetic">Energetic</option>
              <option value="conversational">Conversational</option>
              <option value="warm">Warm</option>
              <option value="measured">Measured</option>
              <option value="deliberate">Deliberate</option>
              <option value="dynamic">Dynamic</option>
            </select>
          </div>

          {/* Slang Usage */}
          <div>
            <label className="flex items-center justify-between p-4 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 cursor-pointer group hover:border-fuchsia-500 dark:hover:border-fuchsia-500 transition-all">
              <div>
                <p className="font-medium text-slate-900 dark:text-slate-100">
                  Enable Slang Usage
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                  Allow casual language and internet slang in captions
                </p>
              </div>
              <div className="relative">
                <input
                  type="checkbox"
                  checked={slangUsage}
                  onChange={(e) => setSlangUsage(e.target.checked)}
                  className="sr-only peer"
                />
                <div
                  className={`
                    w-14 h-8 rounded-full transition-all
                    ${slangUsage ? 'bg-gradient-to-r from-fuchsia-500 to-cyan-500' : 'bg-slate-300 dark:bg-slate-600'}
                  `}
                >
                  <div
                    className={`
                      absolute top-1 left-1 w-6 h-6 bg-white rounded-full shadow-md transition-transform
                      ${slangUsage ? 'translate-x-6' : 'translate-x-0'}
                    `}
                  />
                </div>
              </div>
            </label>
          </div>
        </div>
      </div>

      {/* Cultural References & Examples */}
      <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">
          Context & Voice Examples
        </h3>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Cultural References
            </label>
            <textarea
              value={culturalReferences}
              onChange={(e) => setCulturalReferences(e.target.value)}
              placeholder="e.g., Pop culture, tech trends, fitness culture, fashion weeks, gaming community..."
              rows={3}
              className="w-full px-4 py-3 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:border-fuchsia-500 dark:focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-500/20 transition-all resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Example Caption
            </label>
            <div className="relative">
              <textarea
                value={exampleCaption}
                onChange={(e) => setExampleCaption(e.target.value)}
                placeholder="Write an example caption that demonstrates this influencer's unique voice and style..."
                rows={5}
                className="w-full px-4 py-3 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:border-fuchsia-500 dark:focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-500/20 transition-all resize-none"
              />
              <MessageSquare className="absolute top-3 right-3 w-5 h-5 text-slate-300 dark:text-slate-600" />
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
              This caption should feel authentic to the personality, formality level, and pacing you've defined.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
