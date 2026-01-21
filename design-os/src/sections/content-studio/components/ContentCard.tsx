import { useState } from 'react'
import type { ContentCardProps } from '@/../product/sections/content-studio/types'
import {
  Check,
  Edit3,
  Trash2,
  RotateCw,
  Copy,
  Calendar,
  Image,
  Video,
  Layers,
  Film,
  Play,
  ChevronDown,
  ChevronUp,
  MessageSquare,
  Save,
  X
} from 'lucide-react'

const FORMAT_ICONS = {
  'static-image': Image,
  'video': Video,
  'carousel': Layers,
  'reel': Film,
  'tiktok': Play
}

const STATUS_STYLES = {
  'draft': 'bg-slate-800 text-slate-300',
  'approved': 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30',
  'scheduled': 'bg-fuchsia-500/20 text-fuchsia-400 border border-fuchsia-500/30',
  'published': 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
}

export function ContentCard({
  content,
  onApprove,
  onEdit,
  onDelete,
  onRegenerate,
  onDuplicate,
  onSchedule
}: ContentCardProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editedCaption, setEditedCaption] = useState(content.caption)
  const [isRegenerating, setIsRegenerating] = useState(false)
  const [feedbackPrompt, setFeedbackPrompt] = useState('')
  const [showFeedback, setShowFeedback] = useState(false)
  const [isScheduling, setIsScheduling] = useState(false)
  const [scheduledDate, setScheduledDate] = useState(content.scheduledFor || '')

  const FormatIcon = FORMAT_ICONS[content.formatType]

  const handleSaveEdit = () => {
    onEdit?.(editedCaption)
    setIsEditing(false)
  }

  const handleRegenerate = () => {
    onRegenerate?.(feedbackPrompt)
    setIsRegenerating(false)
    setFeedbackPrompt('')
  }

  const handleSchedule = () => {
    onSchedule?.(scheduledDate)
    setIsScheduling(false)
  }

  return (
    <div className="group bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden hover:border-fuchsia-500/30 transition-all">
      {/* Visual Preview */}
      <div className="relative aspect-square bg-slate-950">
        {/* Placeholder for visual */}
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-950">
          <FormatIcon className="w-16 h-16 text-slate-700" />
        </div>

        {/* Status Badge */}
        <div className="absolute top-3 left-3">
          <span className={`px-3 py-1 rounded-full text-xs font-bold capitalize ${STATUS_STYLES[content.status]}`}>
            {content.status}
          </span>
        </div>

        {/* Format Badge */}
        <div className="absolute top-3 right-3">
          <div className="bg-slate-950/80 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1.5">
            <FormatIcon className="w-3.5 h-3.5 text-cyan-400" />
            <span className="text-xs text-slate-300 capitalize">
              {content.formatType.replace('-', ' ')}
            </span>
          </div>
        </div>

        {/* Quick Actions (on hover) */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="absolute bottom-3 left-3 right-3 flex gap-2">
            {content.status === 'draft' && (
              <button
                onClick={onApprove}
                className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-gradient-to-r from-fuchsia-600 to-cyan-600 text-white rounded-lg font-medium hover:shadow-lg hover:shadow-fuchsia-500/25 transition-all text-sm"
              >
                <Check className="w-4 h-4" />
                Approve
              </button>
            )}
            {content.status === 'approved' && (
              <button
                onClick={() => setIsScheduling(true)}
                className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-gradient-to-r from-fuchsia-600 to-cyan-600 text-white rounded-lg font-medium hover:shadow-lg hover:shadow-fuchsia-500/25 transition-all text-sm"
              >
                <Calendar className="w-4 h-4" />
                Schedule
              </button>
            )}
            <button
              onClick={onDuplicate}
              className="px-3 py-2 bg-slate-800/80 backdrop-blur-sm text-slate-300 rounded-lg hover:bg-slate-700 transition-colors"
              title="Duplicate"
            >
              <Copy className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Content Details */}
      <div className="p-4">
        {/* Influencer Name */}
        <div className="text-xs font-medium text-cyan-400 mb-2">
          {content.influencerName}
        </div>

        {/* Caption */}
        {isEditing ? (
          <div className="mb-3">
            <textarea
              value={editedCaption}
              onChange={(e) => setEditedCaption(e.target.value)}
              className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-fuchsia-500 transition-colors resize-none"
              rows={4}
            />
            <div className="flex gap-2 mt-2">
              <button
                onClick={handleSaveEdit}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-fuchsia-600 to-cyan-600 text-white rounded-lg text-sm font-medium hover:shadow-lg transition-all"
              >
                <Save className="w-3.5 h-3.5" />
                Save
              </button>
              <button
                onClick={() => {
                  setIsEditing(false)
                  setEditedCaption(content.caption)
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 text-slate-300 rounded-lg text-sm font-medium hover:bg-slate-700 transition-colors"
              >
                <X className="w-3.5 h-3.5" />
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <p className="text-sm text-slate-300 mb-3 line-clamp-3">
            {content.caption}
          </p>
        )}

        {/* Feedback History */}
        {content.feedbackHistory.length > 0 && (
          <div className="mb-3">
            <button
              onClick={() => setShowFeedback(!showFeedback)}
              className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-400 transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              {content.feedbackHistory.length} iteration{content.feedbackHistory.length !== 1 ? 's' : ''}
              {showFeedback ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
            </button>
            {showFeedback && (
              <div className="mt-2 space-y-1">
                {content.feedbackHistory.map((feedback, i) => (
                  <div key={i} className="text-xs text-slate-400 pl-5 border-l-2 border-slate-800">
                    {feedback}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Scheduling Info */}
        {isScheduling ? (
          <div className="mb-3">
            <input
              type="datetime-local"
              value={scheduledDate.slice(0, 16)}
              onChange={(e) => setScheduledDate(new Date(e.target.value).toISOString())}
              className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-fuchsia-500 transition-colors"
            />
            <div className="flex gap-2 mt-2">
              <button
                onClick={handleSchedule}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-fuchsia-600 to-cyan-600 text-white rounded-lg text-sm font-medium hover:shadow-lg transition-all"
              >
                <Calendar className="w-3.5 h-3.5" />
                Schedule
              </button>
              <button
                onClick={() => setIsScheduling(false)}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 text-slate-300 rounded-lg text-sm font-medium hover:bg-slate-700 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <>
            {content.scheduledFor && (
              <div className="text-xs text-slate-500 mb-3">
                Scheduled: {new Date(content.scheduledFor).toLocaleString()}
              </div>
            )}
            {content.publishedAt && (
              <div className="text-xs text-emerald-500 mb-3">
                Published: {new Date(content.publishedAt).toLocaleString()}
              </div>
            )}
          </>
        )}

        {/* Regenerate Interface */}
        {isRegenerating ? (
          <div className="mb-3">
            <textarea
              value={feedbackPrompt}
              onChange={(e) => setFeedbackPrompt(e.target.value)}
              placeholder="Provide feedback for regeneration..."
              className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-fuchsia-500 transition-colors resize-none"
              rows={3}
            />
            <div className="flex gap-2 mt-2">
              <button
                onClick={handleRegenerate}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-fuchsia-600 to-cyan-600 text-white rounded-lg text-sm font-medium hover:shadow-lg transition-all"
              >
                <RotateCw className="w-3.5 h-3.5" />
                Regenerate
              </button>
              <button
                onClick={() => {
                  setIsRegenerating(false)
                  setFeedbackPrompt('')
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 text-slate-300 rounded-lg text-sm font-medium hover:bg-slate-700 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : null}

        {/* Action Buttons */}
        <div className="flex gap-2">
          {!isEditing && !isRegenerating && !isScheduling && (
            <>
              <button
                onClick={() => setIsEditing(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 text-slate-300 rounded-lg hover:bg-slate-700 transition-colors text-sm font-medium"
              >
                <Edit3 className="w-3.5 h-3.5" />
                Edit
              </button>
              <button
                onClick={() => setIsRegenerating(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 text-slate-300 rounded-lg hover:bg-slate-700 transition-colors text-sm font-medium"
              >
                <RotateCw className="w-3.5 h-3.5" />
                Regen
              </button>
              <button
                onClick={onDelete}
                className="ml-auto flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 text-red-400 rounded-lg hover:bg-red-950/50 transition-colors text-sm font-medium"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
