import { useState } from 'react'
import type { Content } from '@/../product/sections/content-studio/types'
import {
  ArrowLeft,
  Check,
  Edit3,
  Save,
  X,
  RotateCw,
  Copy,
  Calendar,
  Trash2,
  Sparkles,
  Image,
  Video,
  Layers,
  Film,
  Play,
  Clock,
  MessageSquare,
  Zap
} from 'lucide-react'

const FORMAT_ICONS = {
  'static-image': Image,
  'video': Video,
  'carousel': Layers,
  'reel': Film,
  'tiktok': Play
}

const STATUS_STYLES = {
  'draft': 'bg-slate-800 text-slate-300 border border-slate-700',
  'approved': 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30',
  'scheduled': 'bg-fuchsia-500/20 text-fuchsia-400 border border-fuchsia-500/30',
  'published': 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
}

interface ContentDetailProps {
  content: Content
  onBack?: () => void
  onApprove?: () => void
  onEdit?: (newCaption: string) => void
  onDelete?: () => void
  onRegenerate?: (feedbackPrompt: string) => void
  onDuplicate?: () => void
  onSchedule?: (scheduledDate: string) => void
}

export function ContentDetail({
  content,
  onBack,
  onApprove,
  onEdit,
  onDelete,
  onRegenerate,
  onDuplicate,
  onSchedule
}: ContentDetailProps) {
  const [isEditingCaption, setIsEditingCaption] = useState(false)
  const [editedCaption, setEditedCaption] = useState(content.caption)
  const [feedbackPrompt, setFeedbackPrompt] = useState('')
  const [isScheduling, setIsScheduling] = useState(false)
  const [scheduledDate, setScheduledDate] = useState(content.scheduledFor || '')
  const [showRegenerateForm, setShowRegenerateForm] = useState(false)

  const FormatIcon = FORMAT_ICONS[content.formatType]

  const handleSaveCaption = () => {
    onEdit?.(editedCaption)
    setIsEditingCaption(false)
  }

  const handleRegenerate = () => {
    onRegenerate?.(feedbackPrompt)
    setFeedbackPrompt('')
    setShowRegenerateForm(false)
  }

  const handleSchedule = () => {
    onSchedule?.(scheduledDate)
    setIsScheduling(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-fuchsia-950/20 to-slate-950">
      {/* Header */}
      <div className="border-b border-fuchsia-500/20 bg-slate-950/50 backdrop-blur-xl sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Back Button */}
            <button
              onClick={onBack}
              className="flex items-center gap-2 px-4 py-2 text-slate-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Back to Studio</span>
            </button>

            {/* Status Badge */}
            <div className="flex items-center gap-3">
              <span className={`px-4 py-2 rounded-lg text-sm font-bold capitalize ${STATUS_STYLES[content.status]}`}>
                {content.status}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column - Visual Preview */}
          <div className="space-y-6">
            {/* Visual */}
            <div className="relative aspect-square rounded-xl overflow-hidden bg-slate-950 border border-slate-800">
              {/* Placeholder for visual */}
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 to-slate-950">
                <FormatIcon className="w-24 h-24 text-slate-700 mb-4" />
                <div className="text-sm text-slate-600 font-medium">
                  {content.visualUrl}
                </div>
              </div>

              {/* Format Badge */}
              <div className="absolute top-4 right-4">
                <div className="bg-slate-950/90 backdrop-blur-sm px-3 py-2 rounded-lg flex items-center gap-2 border border-slate-800">
                  <FormatIcon className="w-4 h-4 text-cyan-400" />
                  <span className="text-sm text-slate-300 capitalize font-medium">
                    {content.formatType.replace('-', ' ')}
                  </span>
                </div>
              </div>
            </div>

            {/* Metadata Card */}
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
              <h3 className="text-sm font-bold text-slate-400 mb-4 uppercase tracking-wider">
                Metadata
              </h3>

              <div className="space-y-3">
                <div>
                  <div className="text-xs text-slate-500 mb-1">Influencer</div>
                  <div className="text-white font-medium">{content.influencerName}</div>
                </div>

                <div>
                  <div className="text-xs text-slate-500 mb-1">Created</div>
                  <div className="text-slate-300 text-sm">
                    {new Date(content.createdAt).toLocaleString()}
                  </div>
                </div>

                {content.scheduledFor && (
                  <div>
                    <div className="text-xs text-slate-500 mb-1">Scheduled For</div>
                    <div className="flex items-center gap-2 text-fuchsia-400 text-sm font-medium">
                      <Clock className="w-4 h-4" />
                      {new Date(content.scheduledFor).toLocaleString()}
                    </div>
                  </div>
                )}

                {content.publishedAt && (
                  <div>
                    <div className="text-xs text-slate-500 mb-1">Published</div>
                    <div className="flex items-center gap-2 text-emerald-400 text-sm font-medium">
                      <Zap className="w-4 h-4" />
                      {new Date(content.publishedAt).toLocaleString()}
                    </div>
                  </div>
                )}

                <div>
                  <div className="text-xs text-slate-500 mb-1">Generation Prompt</div>
                  <div className="text-slate-400 text-sm italic">
                    "{content.generationPrompt}"
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Caption & Actions */}
          <div className="space-y-6">
            {/* Caption Card */}
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider">
                  Caption
                </h3>
                {!isEditingCaption && (
                  <button
                    onClick={() => setIsEditingCaption(true)}
                    className="flex items-center gap-2 px-3 py-1.5 text-sm text-cyan-400 hover:text-cyan-300 transition-colors"
                  >
                    <Edit3 className="w-4 h-4" />
                    Edit
                  </button>
                )}
              </div>

              {isEditingCaption ? (
                <div className="space-y-3">
                  <textarea
                    value={editedCaption}
                    onChange={(e) => setEditedCaption(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-950 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-fuchsia-500 transition-colors resize-none"
                    rows={8}
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={handleSaveCaption}
                      className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-fuchsia-600 to-cyan-600 text-white rounded-lg font-medium hover:shadow-lg hover:shadow-fuchsia-500/25 transition-all"
                    >
                      <Save className="w-4 h-4" />
                      Save Caption
                    </button>
                    <button
                      onClick={() => {
                        setIsEditingCaption(false)
                        setEditedCaption(content.caption)
                      }}
                      className="flex items-center gap-2 px-4 py-2 bg-slate-800 text-slate-300 rounded-lg font-medium hover:bg-slate-700 transition-colors"
                    >
                      <X className="w-4 h-4" />
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <p className="text-slate-300 leading-relaxed whitespace-pre-wrap">
                  {content.caption}
                </p>
              )}
            </div>

            {/* Feedback History */}
            {content.feedbackHistory.length > 0 && (
              <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
                <div className="flex items-center gap-2 mb-4">
                  <MessageSquare className="w-4 h-4 text-cyan-400" />
                  <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider">
                    Refinement History
                  </h3>
                  <span className="ml-auto text-xs text-slate-500 font-medium">
                    {content.feedbackHistory.length} iteration{content.feedbackHistory.length !== 1 ? 's' : ''}
                  </span>
                </div>

                <div className="space-y-3">
                  {content.feedbackHistory.map((feedback, i) => (
                    <div
                      key={i}
                      className="flex gap-3 p-3 bg-slate-950/50 border border-slate-800 rounded-lg"
                    >
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-fuchsia-500/20 border border-fuchsia-500/30 flex items-center justify-center">
                        <span className="text-xs font-bold text-fuchsia-400">
                          {i + 1}
                        </span>
                      </div>
                      <p className="text-sm text-slate-400 flex-1">
                        {feedback}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Regenerate Form */}
            {showRegenerateForm ? (
              <div className="bg-slate-900/50 border border-fuchsia-500/30 rounded-xl p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="w-5 h-5 text-fuchsia-400" />
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                    Regenerate with Feedback
                  </h3>
                </div>

                <textarea
                  value={feedbackPrompt}
                  onChange={(e) => setFeedbackPrompt(e.target.value)}
                  placeholder="Describe what you'd like to change... (e.g., 'Make it more casual', 'Add more energy', 'Focus on the product benefits')"
                  className="w-full px-4 py-3 bg-slate-950 border border-slate-700 rounded-lg text-slate-200 placeholder-slate-600 focus:outline-none focus:border-fuchsia-500 transition-colors resize-none mb-4"
                  rows={4}
                />

                <div className="flex gap-2">
                  <button
                    onClick={handleRegenerate}
                    disabled={!feedbackPrompt.trim()}
                    className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-fuchsia-600 to-cyan-600 text-white rounded-lg font-medium hover:shadow-lg hover:shadow-fuchsia-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <RotateCw className="w-4 h-4" />
                    Regenerate Content
                  </button>
                  <button
                    onClick={() => {
                      setShowRegenerateForm(false)
                      setFeedbackPrompt('')
                    }}
                    className="flex items-center gap-2 px-4 py-2 bg-slate-800 text-slate-300 rounded-lg font-medium hover:bg-slate-700 transition-colors"
                  >
                    <X className="w-4 h-4" />
                    Cancel
                  </button>
                </div>
              </div>
            ) : null}

            {/* Schedule Form */}
            {isScheduling ? (
              <div className="bg-slate-900/50 border border-fuchsia-500/30 rounded-xl p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Calendar className="w-5 h-5 text-fuchsia-400" />
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                    Schedule Content
                  </h3>
                </div>

                <input
                  type="datetime-local"
                  value={scheduledDate ? new Date(scheduledDate).toISOString().slice(0, 16) : ''}
                  onChange={(e) => setScheduledDate(new Date(e.target.value).toISOString())}
                  className="w-full px-4 py-3 bg-slate-950 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-fuchsia-500 transition-colors mb-4"
                />

                <div className="flex gap-2">
                  <button
                    onClick={handleSchedule}
                    className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-fuchsia-600 to-cyan-600 text-white rounded-lg font-medium hover:shadow-lg hover:shadow-fuchsia-500/25 transition-all"
                  >
                    <Calendar className="w-4 h-4" />
                    Set Schedule
                  </button>
                  <button
                    onClick={() => setIsScheduling(false)}
                    className="flex items-center gap-2 px-4 py-2 bg-slate-800 text-slate-300 rounded-lg font-medium hover:bg-slate-700 transition-colors"
                  >
                    <X className="w-4 h-4" />
                    Cancel
                  </button>
                </div>
              </div>
            ) : null}

            {/* Primary Actions */}
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
              <h3 className="text-sm font-bold text-slate-400 mb-4 uppercase tracking-wider">
                Actions
              </h3>

              <div className="space-y-3">
                {content.status === 'draft' && !isScheduling && !showRegenerateForm && (
                  <button
                    onClick={onApprove}
                    className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-fuchsia-600 to-cyan-600 text-white rounded-lg font-medium hover:shadow-lg hover:shadow-fuchsia-500/25 transition-all"
                  >
                    <Check className="w-5 h-5" />
                    Approve Content
                  </button>
                )}

                {content.status === 'approved' && !isScheduling && !showRegenerateForm && (
                  <button
                    onClick={() => setIsScheduling(true)}
                    className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-fuchsia-600 to-cyan-600 text-white rounded-lg font-medium hover:shadow-lg hover:shadow-fuchsia-500/25 transition-all"
                  >
                    <Calendar className="w-5 h-5" />
                    Schedule for Publishing
                  </button>
                )}

                {!showRegenerateForm && !isScheduling && (
                  <button
                    onClick={() => setShowRegenerateForm(true)}
                    className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-slate-800 text-slate-300 rounded-lg font-medium hover:bg-slate-700 transition-colors"
                  >
                    <RotateCw className="w-5 h-5" />
                    Regenerate with Feedback
                  </button>
                )}

                {!showRegenerateForm && !isScheduling && (
                  <>
                    <button
                      onClick={onDuplicate}
                      className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-slate-800 text-slate-300 rounded-lg font-medium hover:bg-slate-700 transition-colors"
                    >
                      <Copy className="w-5 h-5" />
                      Duplicate Content
                    </button>

                    <button
                      onClick={onDelete}
                      className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-slate-800 text-red-400 rounded-lg font-medium hover:bg-red-950/50 transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                      Delete Content
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
