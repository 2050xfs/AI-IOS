import { Check, Play, Sparkles } from 'lucide-react'
import type { PreviewStepProps } from '@/../product/sections/influencer-designer/types'

export function PreviewStep({ influencer, onSave }: PreviewStepProps) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-br from-fuchsia-600 via-fuchsia-500 to-cyan-500 rounded-xl p-8 text-white">
        <div className="flex items-center gap-3 mb-3">
          <Sparkles className="w-8 h-8" />
          <h2 className="text-3xl font-bold">Influencer Created!</h2>
        </div>
        <p className="text-fuchsia-100 text-lg">
          Review everything below, then save to bring this influencer to life.
        </p>
      </div>

      {/* Visual Identity */}
      <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800">
        <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-4">
          Visual Identity
        </h3>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Foundation Image */}
          <div>
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Foundation Image
            </p>
            <div className="aspect-[3/4] rounded-lg overflow-hidden bg-slate-100 dark:bg-slate-800">
              <div
                className="w-full h-full bg-cover bg-center"
                style={{ backgroundImage: `url(${influencer.visualIdentity.foundationImageUrl})` }}
              />
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
              {influencer.visualIdentity.description}
            </p>
          </div>

          {/* Contact Sheet Preview */}
          <div>
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Contact Sheet ({influencer.visualIdentity.contactSheet.length} angles)
            </p>
            <div className="grid grid-cols-3 gap-2">
              {influencer.visualIdentity.contactSheet.slice(0, 9).map((angle, index) => (
                <div key={index} className="aspect-[3/4] rounded-lg overflow-hidden bg-slate-100 dark:bg-slate-800">
                  <div
                    className="w-full h-full bg-cover bg-center"
                    style={{ backgroundImage: `url(${angle.imageUrl})` }}
                  />
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
              {influencer.visualIdentity.videoSampleUrls.length} video samples generated
            </p>
          </div>
        </div>
      </div>

      {/* Personality */}
      <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800">
        <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-4">
          Personality Architecture
        </h3>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[
            { label: 'Confidence', value: influencer.personality.confidence },
            { label: 'Warmth', value: influencer.personality.warmth },
            { label: 'Authority', value: influencer.personality.authority },
            { label: 'Relatability', value: influencer.personality.relatability },
          ].map((trait) => (
            <div key={trait.label} className="text-center">
              <div className="w-20 h-20 mx-auto mb-2 rounded-full bg-gradient-to-br from-fuchsia-500 to-cyan-500 flex items-center justify-center">
                <span className="text-2xl font-bold text-white">{trait.value}</span>
              </div>
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{trait.label}</p>
            </div>
          ))}
        </div>

        <div className="space-y-3">
          <div>
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
              Humor Style
            </p>
            <p className="text-slate-600 dark:text-slate-400">{influencer.personality.humorStyle}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
              Emotional Tone
            </p>
            <p className="text-slate-600 dark:text-slate-400">
              {influencer.personality.emotionalTone}
            </p>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
              Behavioral Notes
            </p>
            <p className="text-slate-600 dark:text-slate-400">
              {influencer.personality.behavioralNotes}
            </p>
          </div>
        </div>
      </div>

      {/* Voice & Language */}
      <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800">
        <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-4">
          Voice & Language
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div>
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
              Formality
            </p>
            <p className="text-slate-600 dark:text-slate-400 capitalize">
              {influencer.voice.formalityLevel.replace('-', ' ')}
            </p>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Pacing</p>
            <p className="text-slate-600 dark:text-slate-400 capitalize">{influencer.voice.pacing}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
              Slang Usage
            </p>
            <p className="text-slate-600 dark:text-slate-400">
              {influencer.voice.slangUsage ? 'Enabled' : 'Disabled'}
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <div>
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
              Cultural References
            </p>
            <p className="text-slate-600 dark:text-slate-400">
              {influencer.voice.culturalReferences}
            </p>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Example Caption
            </p>
            <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg border-l-4 border-fuchsia-500">
              <p className="text-slate-700 dark:text-slate-300 italic">
                "{influencer.voice.exampleCaption}"
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Boundaries */}
      <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800">
        <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-4">
          Boundaries & Guardrails
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Topics to Avoid
            </p>
            <div className="flex flex-wrap gap-2">
              {influencer.boundaries.topicsToAvoid.map((topic, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-red-50 dark:bg-red-950/20 text-red-700 dark:text-red-400 text-sm rounded-lg border border-red-200 dark:border-red-800"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Core Values
            </p>
            <div className="flex flex-wrap gap-2">
              {influencer.boundaries.values.map((value, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-gradient-to-r from-fuchsia-50 to-cyan-50 dark:from-fuchsia-950/20 dark:to-cyan-950/20 text-fuchsia-700 dark:text-fuchsia-400 text-sm rounded-lg border border-fuchsia-200 dark:border-fuchsia-800"
                >
                  {value}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Language Restrictions
            </p>
            <div className="flex flex-wrap gap-2">
              {influencer.boundaries.languageRestrictions.map((restriction, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-cyan-50 dark:bg-cyan-950/20 text-cyan-700 dark:text-cyan-400 text-sm rounded-lg border border-cyan-200 dark:border-cyan-800"
                >
                  {restriction}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
              Controversy Threshold
            </p>
            <p className="text-slate-600 dark:text-slate-400 text-sm">
              {influencer.boundaries.controversyThresholds}
            </p>
          </div>
        </div>
      </div>

      {/* Brand Rules */}
      <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800">
        <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-4">
          Brand Operating System
        </h3>

        <div className="space-y-4">
          {[
            { label: 'Visual Standards', value: influencer.brandRules.visualStandards },
            { label: 'Messaging Priorities', value: influencer.brandRules.messagingPriorities },
            { label: 'Product Focus', value: influencer.brandRules.productFocus },
            { label: 'CTA Style', value: influencer.brandRules.ctaStyle },
            { label: 'Posting Intent', value: influencer.brandRules.postingIntent },
            { label: 'Marketing Goals', value: influencer.brandRules.marketingGoals },
          ].map((rule) => (
            <div key={rule.label}>
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                {rule.label}
              </p>
              <p className="text-slate-600 dark:text-slate-400 text-sm">{rule.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Save Actions */}
      <div className="flex gap-3 pt-4">
        <button
          onClick={() => onSave?.(influencer)}
          className="flex-1 px-8 py-4 bg-gradient-to-r from-fuchsia-600 to-cyan-500 hover:from-fuchsia-500 hover:to-cyan-400 text-white font-bold text-lg rounded-xl transition-all shadow-lg hover:shadow-fuchsia-500/50 flex items-center justify-center gap-3"
        >
          <Check className="w-6 h-6" />
          <span>Save Influencer</span>
        </button>
      </div>
    </div>
  )
}
