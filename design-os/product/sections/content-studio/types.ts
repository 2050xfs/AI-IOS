// =============================================================================
// Data Types
// =============================================================================

export interface ContentProtocol {
  id: string
  name: string
  description: string
  frequency: 'daily' | 'weekly' | 'campaign-burst' | 'monthly'
  formatType: 'static-image' | 'video' | 'carousel' | 'reel' | 'tiktok' | 'mixed'
  contentTheme: string
  isActive: boolean
  targetInfluencers: string[]
}

export interface Content {
  id: string
  influencerId: string
  influencerName: string
  visualUrl: string
  caption: string
  formatType: 'static-image' | 'video' | 'carousel' | 'reel' | 'tiktok'
  status: 'draft' | 'approved' | 'scheduled' | 'published'
  createdAt: string
  scheduledFor: string | null
  publishedAt: string | null
  generationPrompt: string
  feedbackHistory: string[]
}

// =============================================================================
// Component Props
// =============================================================================

export interface ContentStudioProps {
  /** The list of content pieces to display */
  content: Content[]
  /** The list of content protocols available */
  contentProtocols: ContentProtocol[]
  /** List of influencers (id and name) for the selector */
  influencers?: Array<{ id: string; name: string }>
  /** Currently selected influencer ID */
  selectedInfluencerId?: string
  /** Called when user selects an influencer */
  onSelectInfluencer?: (influencerId: string) => void
  /** Called when user wants to approve a content piece */
  onApprove?: (id: string) => void
  /** Called when user wants to edit a content piece's caption */
  onEdit?: (id: string, newCaption: string) => void
  /** Called when user wants to delete a content piece */
  onDelete?: (id: string) => void
  /** Called when user wants to regenerate a content piece with feedback */
  onRegenerate?: (id: string, feedbackPrompt: string) => void
  /** Called when user wants to duplicate a content piece */
  onDuplicate?: (id: string) => void
  /** Called when user wants to schedule a content piece */
  onSchedule?: (id: string, scheduledDate: string) => void
  /** Called when user wants to create a new content protocol */
  onCreateProtocol?: (protocol: Omit<ContentProtocol, 'id'>) => void
  /** Called when user wants to activate a content protocol */
  onActivateProtocol?: (protocolId: string) => void
  /** Called when user wants to edit an existing protocol */
  onEditProtocol?: (protocolId: string, updates: Partial<ContentProtocol>) => void
  /** Called when user wants to delete a protocol */
  onDeleteProtocol?: (protocolId: string) => void
}

// =============================================================================
// Sub-Component Props
// =============================================================================

export interface ContentCardProps {
  content: Content
  onApprove?: () => void
  onEdit?: (newCaption: string) => void
  onDelete?: () => void
  onRegenerate?: (feedbackPrompt: string) => void
  onDuplicate?: () => void
  onSchedule?: (scheduledDate: string) => void
}

export interface ProtocolCardProps {
  protocol: ContentProtocol
  onActivate?: () => void
  onEdit?: (updates: Partial<ContentProtocol>) => void
  onDelete?: () => void
}

export interface InfluencerSelectorProps {
  influencers: Array<{ id: string; name: string; avatarUrl?: string }>
  selectedInfluencerId?: string
  onSelect?: (influencerId: string) => void
}

export interface ContentFiltersProps {
  formatTypes: Array<'static-image' | 'video' | 'carousel' | 'reel' | 'tiktok'>
  statuses: Array<'draft' | 'approved' | 'scheduled' | 'published'>
  selectedFormat?: string
  selectedStatus?: string
  dateRange?: { start: string; end: string }
  onFilterFormat?: (formatType: string | undefined) => void
  onFilterStatus?: (status: string | undefined) => void
  onFilterDateRange?: (range: { start: string; end: string } | undefined) => void
}
