import { useState } from 'react'
import { Plus, X, AlertTriangle } from 'lucide-react'
import type { BoundariesStepProps } from '@/../product/sections/influencer-designer/types'

export function BoundariesStep({ data, onUpdate }: BoundariesStepProps) {
  const [topicsToAvoid, setTopicsToAvoid] = useState<string[]>(data?.topicsToAvoid || [])
  const [values, setValues] = useState<string[]>(data?.values || [])
  const [languageRestrictions, setLanguageRestrictions] = useState<string[]>(
    data?.languageRestrictions || []
  )
  const [controversyThresholds, setControversyThresholds] = useState(
    data?.controversyThresholds || ''
  )
  const [newTopicInput, setNewTopicInput] = useState('')
  const [newValueInput, setNewValueInput] = useState('')
  const [newLanguageInput, setNewLanguageInput] = useState('')

  const handleAddTopic = () => {
    if (newTopicInput.trim()) {
      setTopicsToAvoid([...topicsToAvoid, newTopicInput.trim()])
      setNewTopicInput('')
    }
  }

  const handleRemoveTopic = (index: number) => {
    setTopicsToAvoid(topicsToAvoid.filter((_, i) => i !== index))
  }

  const handleAddValue = () => {
    if (newValueInput.trim()) {
      setValues([...values, newValueInput.trim()])
      setNewValueInput('')
    }
  }

  const handleRemoveValue = (index: number) => {
    setValues(values.filter((_, i) => i !== index))
  }

  const handleAddLanguage = () => {
    if (newLanguageInput.trim()) {
      setLanguageRestrictions([...languageRestrictions, newLanguageInput.trim()])
      setNewLanguageInput('')
    }
  }

  const handleRemoveLanguage = (index: number) => {
    setLanguageRestrictions(languageRestrictions.filter((_, i) => i !== index))
  }

  const handleContinue = () => {
    onUpdate?.({
      topicsToAvoid,
      values,
      languageRestrictions,
      controversyThresholds,
    })
  }

  return (
    <div className="space-y-6">
      {/* Topics to Avoid */}
      <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800">
        <div className="flex items-start gap-3 mb-4">
          <div className="w-10 h-10 rounded-lg bg-red-100 dark:bg-red-950/30 flex items-center justify-center flex-shrink-0">
            <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-1">
              Topics to Avoid
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Define subjects this influencer should never discuss or promote
            </p>
          </div>
        </div>

        <div className="flex gap-2 mb-3">
          <input
            type="text"
            value={newTopicInput}
            onChange={(e) => setNewTopicInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAddTopic()}
            placeholder="Add a topic to avoid..."
            className="flex-1 px-4 py-2.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:border-fuchsia-500 dark:focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-500/20 transition-all"
          />
          <button
            onClick={handleAddTopic}
            className="px-4 py-2.5 bg-fuchsia-600 hover:bg-fuchsia-700 text-white rounded-lg transition-colors flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Add</span>
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {topicsToAvoid.map((topic, index) => (
            <div
              key={index}
              className="group flex items-center gap-2 px-3 py-1.5 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-lg"
            >
              <span className="text-sm text-red-700 dark:text-red-400">{topic}</span>
              <button
                onClick={() => handleRemoveTopic(index)}
                className="text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300 transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Values */}
      <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">
          Core Values
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
          Principles and values this influencer upholds and promotes
        </p>

        <div className="flex gap-2 mb-3">
          <input
            type="text"
            value={newValueInput}
            onChange={(e) => setNewValueInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAddValue()}
            placeholder="Add a core value..."
            className="flex-1 px-4 py-2.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:border-fuchsia-500 dark:focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-500/20 transition-all"
          />
          <button
            onClick={handleAddValue}
            className="px-4 py-2.5 bg-fuchsia-600 hover:bg-fuchsia-700 text-white rounded-lg transition-colors flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Add</span>
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {values.map((value, index) => (
            <div
              key={index}
              className="group flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-fuchsia-50 to-cyan-50 dark:from-fuchsia-950/20 dark:to-cyan-950/20 border border-fuchsia-200 dark:border-fuchsia-800 rounded-lg"
            >
              <span className="text-sm text-fuchsia-700 dark:text-fuchsia-400">{value}</span>
              <button
                onClick={() => handleRemoveValue(index)}
                className="text-fuchsia-600 dark:text-fuchsia-400 hover:text-fuchsia-800 dark:hover:text-fuchsia-300 transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Language Restrictions */}
      <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">
          Language Restrictions
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
          Specific language rules and constraints for content generation
        </p>

        <div className="flex gap-2 mb-3">
          <input
            type="text"
            value={newLanguageInput}
            onChange={(e) => setNewLanguageInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAddLanguage()}
            placeholder="Add a language restriction..."
            className="flex-1 px-4 py-2.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:border-fuchsia-500 dark:focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-500/20 transition-all"
          />
          <button
            onClick={handleAddLanguage}
            className="px-4 py-2.5 bg-fuchsia-600 hover:bg-fuchsia-700 text-white rounded-lg transition-colors flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Add</span>
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {languageRestrictions.map((restriction, index) => (
            <div
              key={index}
              className="group flex items-center gap-2 px-3 py-1.5 bg-cyan-50 dark:bg-cyan-950/20 border border-cyan-200 dark:border-cyan-800 rounded-lg"
            >
              <span className="text-sm text-cyan-700 dark:text-cyan-400">{restriction}</span>
              <button
                onClick={() => handleRemoveLanguage(index)}
                className="text-cyan-600 dark:text-cyan-400 hover:text-cyan-800 dark:hover:text-cyan-300 transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Controversy Thresholds */}
      <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">
          Controversy Thresholds
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
          Define the influencer's approach to sensitive or divisive topics
        </p>

        <textarea
          value={controversyThresholds}
          onChange={(e) => setControversyThresholds(e.target.value)}
          placeholder="e.g., Low tolerance for divisive topics, focus on positive messaging; or Moderate tolerance, willing to share thoughtful opinions on industry issues..."
          rows={4}
          className="w-full px-4 py-3 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:border-fuchsia-500 dark:focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-500/20 transition-all resize-none"
        />
      </div>
    </div>
  )
}
