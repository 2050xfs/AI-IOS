// =============================================================================
// Data Types
// =============================================================================

export interface CameraAngle {
  label: string
  imageUrl: string
}

export interface VisualIdentity {
  foundationImageUrl: string
  contactSheet: CameraAngle[]
  videoSampleUrls: string[]
  description: string
}

export interface PersonalityTraits {
  confidence: number
  warmth: number
  authority: number
  relatability: number
  humorStyle: string
  emotionalTone: string
  behavioralNotes: string
}

export interface VoiceSettings {
  formalityLevel: 'very-casual' | 'casual' | 'professional' | 'formal'
  pacing: 'energetic' | 'conversational' | 'warm' | 'measured' | 'deliberate' | 'dynamic'
  slangUsage: boolean
  culturalReferences: string
  exampleCaption: string
}

export interface Boundaries {
  topicsToAvoid: string[]
  values: string[]
  languageRestrictions: string[]
  controversyThresholds: string
}

export interface BrandRules {
  visualStandards: string
  messagingPriorities: string
  productFocus: string
  ctaStyle: string
  postingIntent: string
  marketingGoals: string
}

export interface Influencer {
  id: string
  name: string
  status: 'draft' | 'active' | 'paused' | 'archived'
  createdAt: string
  updatedAt: string
  niche: string
  visualIdentity: VisualIdentity
  personality: PersonalityTraits
  voice: VoiceSettings
  boundaries: Boundaries
  brandRules: BrandRules
}

// =============================================================================
// Component Props
// =============================================================================

export interface InfluencerDesignerProps {
  /** The list of influencers to display */
  influencers: Influencer[]
  /** Called when user wants to view an influencer's full profile */
  onView?: (id: string) => void
  /** Called when user wants to edit an influencer (opens wizard with pre-populated data) */
  onEdit?: (id: string) => void
  /** Called when user wants to delete an influencer */
  onDelete?: (id: string) => void
  /** Called when user wants to duplicate an influencer as a starting point */
  onDuplicate?: (id: string) => void
  /** Called when user wants to create a new influencer (opens creation wizard) */
  onCreate?: () => void
}

// =============================================================================
// Wizard Step Props
// =============================================================================

export interface WizardStepProps {
  /** Current step number (1-5) */
  currentStep: number
  /** Total number of steps */
  totalSteps: number
  /** Called when user clicks Back button */
  onBack?: () => void
  /** Called when user clicks Next button */
  onNext?: () => void
  /** Called when user clicks Cancel button */
  onCancel?: () => void
}

export interface VisualIdentityStepProps extends WizardStepProps {
  /** Current visual identity data */
  data?: Partial<VisualIdentity>
  /** Called when foundation image is generated and approved */
  onFoundationApproved?: (imageUrl: string, description: string) => void
  /** Called when contact sheet is generated */
  onContactSheetGenerated?: (contactSheet: CameraAngle[]) => void
  /** Called when video samples are generated */
  onVideoSamplesGenerated?: (videoUrls: string[]) => void
  /** Called when entire visual identity is approved */
  onApprove?: (visualIdentity: VisualIdentity) => void
}

export interface PersonalityStepProps extends WizardStepProps {
  /** Current personality data */
  data?: Partial<PersonalityTraits>
  /** Called when personality traits are updated */
  onUpdate?: (personality: PersonalityTraits) => void
}

export interface VoiceStepProps extends WizardStepProps {
  /** Current voice settings data */
  data?: Partial<VoiceSettings>
  /** Called when voice settings are updated */
  onUpdate?: (voice: VoiceSettings) => void
}

export interface BoundariesStepProps extends WizardStepProps {
  /** Current boundaries data */
  data?: Partial<Boundaries>
  /** Called when boundaries are updated */
  onUpdate?: (boundaries: Boundaries) => void
}

export interface BrandRulesStepProps extends WizardStepProps {
  /** Current brand rules data */
  data?: Partial<BrandRules>
  /** Called when brand rules are updated */
  onUpdate?: (brandRules: BrandRules) => void
}

export interface PreviewStepProps extends WizardStepProps {
  /** The complete influencer data to preview */
  influencer: Omit<Influencer, 'id' | 'createdAt' | 'updatedAt'>
  /** Called when user saves the influencer */
  onSave?: (influencer: Omit<Influencer, 'id' | 'createdAt' | 'updatedAt'>) => void
}
