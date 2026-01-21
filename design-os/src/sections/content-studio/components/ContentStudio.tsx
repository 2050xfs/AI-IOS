import { useState } from 'react'
import type { ContentStudioProps } from '@/../product/sections/content-studio/types'
import { InfluencerSelector } from './InfluencerSelector'
import { ContentFilters } from './ContentFilters'
import { ContentCard } from './ContentCard'
import { ProtocolCard } from './ProtocolCard'
import { Zap, Sparkles, Plus } from 'lucide-react'

type TabValue = 'draft' | 'approved' | 'scheduled' | 'published' | 'protocols'

export function ContentStudio({
  content,
  contentProtocols,
  influencers,
  selectedInfluencerId,
  onSelectInfluencer,
  onApprove,
  onEdit,
  onDelete,
  onRegenerate,
  onDuplicate,
  onSchedule,
  onCreateProtocol,
  onActivateProtocol,
  onEditProtocol,
  onDeleteProtocol
}: ContentStudioProps) {
  const [activeTab, setActiveTab] = useState<TabValue>('draft')
  const [selectedFormat, setSelectedFormat] = useState<string | undefined>()
  const [selectedStatus, setSelectedStatus] = useState<string | undefined>()

  // Filter content based on active tab and selected influencer
  const filteredContent = content.filter(item => {
    // Filter by influencer if one is selected
    if (selectedInfluencerId && item.influencerId !== selectedInfluencerId) {
      return false
    }

    // Filter by tab (status)
    if (activeTab !== 'protocols' && item.status !== activeTab) {
      return false
    }

    // Filter by format if selected
    if (selectedFormat && item.formatType !== selectedFormat) {
      return false
    }

    // Filter by status if selected (for cross-tab filtering)
    if (selectedStatus && item.status !== selectedStatus) {
      return false
    }

    return true
  })

  // Filter protocols based on selected influencer
  const filteredProtocols = contentProtocols.filter(protocol => {
    if (!selectedInfluencerId) return true
    return protocol.targetInfluencers.includes(selectedInfluencerId)
  })

  // Count content by status for badge indicators
  const statusCounts = {
    draft: content.filter(c => c.status === 'draft').length,
    approved: content.filter(c => c.status === 'approved').length,
    scheduled: content.filter(c => c.status === 'scheduled').length,
    published: content.filter(c => c.status === 'published').length
  }

  const tabs = [
    { value: 'draft' as TabValue, label: 'Draft', count: statusCounts.draft, icon: Sparkles },
    { value: 'approved' as TabValue, label: 'Approved', count: statusCounts.approved, icon: Zap },
    { value: 'scheduled' as TabValue, label: 'Scheduled', count: statusCounts.scheduled, icon: Zap },
    { value: 'published' as TabValue, label: 'Published', count: statusCounts.published, icon: Zap },
    { value: 'protocols' as TabValue, label: 'Protocols', count: contentProtocols.length, icon: Plus }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-fuchsia-950/20 to-slate-950">
      {/* Header */}
      <div className="border-b border-fuchsia-500/20 bg-slate-950/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Title */}
          <div className="mb-6">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-fuchsia-400 via-cyan-400 to-fuchsia-400 bg-clip-text text-transparent mb-2">
              Content Studio
            </h1>
            <p className="text-slate-400">
              Generate, refine, and schedule content for your AI influencers
            </p>
          </div>

          {/* Influencer Selector */}
          {influencers && influencers.length > 0 && (
            <InfluencerSelector
              influencers={influencers}
              selectedInfluencerId={selectedInfluencerId}
              onSelect={onSelectInfluencer}
            />
          )}

          {/* Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-2 mt-6">
            {tabs.map(tab => {
              const Icon = tab.icon
              const isActive = activeTab === tab.value

              return (
                <button
                  key={tab.value}
                  onClick={() => setActiveTab(tab.value)}
                  className={`
                    flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all whitespace-nowrap
                    ${isActive
                      ? 'bg-gradient-to-r from-fuchsia-600 to-cyan-600 text-white shadow-lg shadow-fuchsia-500/25'
                      : 'bg-slate-900/50 text-slate-400 hover:bg-slate-900 hover:text-slate-300 border border-slate-800'
                    }
                  `}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                  <span className={`
                    px-2 py-0.5 rounded-full text-xs font-bold
                    ${isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-800 text-slate-400'
                    }
                  `}>
                    {tab.count}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {activeTab === 'protocols' ? (
          // Protocols View
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-white mb-1">Content Protocols</h2>
                <p className="text-slate-400">
                  Repeatable structures that automatically generate content
                </p>
              </div>
              <button
                onClick={() => onCreateProtocol?.({
                  name: '',
                  description: '',
                  frequency: 'daily',
                  formatType: 'static-image',
                  contentTheme: '',
                  isActive: false,
                  targetInfluencers: selectedInfluencerId ? [selectedInfluencerId] : []
                })}
                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-fuchsia-600 to-cyan-600 text-white rounded-lg font-medium hover:shadow-lg hover:shadow-fuchsia-500/25 transition-all"
              >
                <Plus className="w-5 h-5" />
                Create Protocol
              </button>
            </div>

            {filteredProtocols.length === 0 ? (
              <div className="text-center py-20 border-2 border-dashed border-slate-800 rounded-xl">
                <Sparkles className="w-16 h-16 mx-auto mb-4 text-slate-600" />
                <h3 className="text-xl font-semibold text-slate-400 mb-2">No protocols yet</h3>
                <p className="text-slate-500 mb-6">
                  Create a content protocol to automate content generation
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProtocols.map(protocol => (
                  <ProtocolCard
                    key={protocol.id}
                    protocol={protocol}
                    onActivate={() => onActivateProtocol?.(protocol.id)}
                    onEdit={(updates) => onEditProtocol?.(protocol.id, updates)}
                    onDelete={() => onDeleteProtocol?.(protocol.id)}
                  />
                ))}
              </div>
            )}
          </div>
        ) : (
          // Content View
          <div>
            {/* Filters */}
            <ContentFilters
              formatTypes={['static-image', 'video', 'carousel', 'reel', 'tiktok']}
              statuses={['draft', 'approved', 'scheduled', 'published']}
              selectedFormat={selectedFormat}
              selectedStatus={selectedStatus}
              onFilterFormat={setSelectedFormat}
              onFilterStatus={setSelectedStatus}
            />

            {/* Content Grid */}
            {filteredContent.length === 0 ? (
              <div className="text-center py-20 border-2 border-dashed border-slate-800 rounded-xl">
                <Zap className="w-16 h-16 mx-auto mb-4 text-slate-600" />
                <h3 className="text-xl font-semibold text-slate-400 mb-2">
                  No {activeTab} content
                </h3>
                <p className="text-slate-500 mb-6">
                  {activeTab === 'draft'
                    ? 'Activate a protocol to start generating content'
                    : `No content in ${activeTab} status`
                  }
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
                {filteredContent.map(item => (
                  <ContentCard
                    key={item.id}
                    content={item}
                    onApprove={() => onApprove?.(item.id)}
                    onEdit={(newCaption) => onEdit?.(item.id, newCaption)}
                    onDelete={() => onDelete?.(item.id)}
                    onRegenerate={(feedback) => onRegenerate?.(item.id, feedback)}
                    onDuplicate={() => onDuplicate?.(item.id)}
                    onSchedule={(date) => onSchedule?.(item.id, date)}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
