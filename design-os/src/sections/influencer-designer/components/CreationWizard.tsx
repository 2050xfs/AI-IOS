// Design tokens: fuchsia (primary), cyan (secondary), slate (neutral)
// Typography: Space Grotesk (headings), Inter (body)

import { useState } from 'react'
import type { Influencer, VisualIdentity, PersonalityTraits, VoiceSettings, Boundaries, BrandRules } from '@/../product/sections/influencer-designer/types'
import { WizardProgress } from './WizardProgress'
import { WizardNavigation } from './WizardNavigation'
import { VisualIdentityStep } from './VisualIdentityStep'
import { PersonalityStep } from './PersonalityStep'
import { VoiceStep } from './VoiceStep'
import { BoundariesStep } from './BoundariesStep'
import { BrandRulesStep } from './BrandRulesStep'
import { PreviewStep } from './PreviewStep'

interface CreationWizardProps {
  initialData?: Partial<Omit<Influencer, 'id' | 'createdAt' | 'updatedAt'>>
  onSave?: (influencer: Omit<Influencer, 'id' | 'createdAt' | 'updatedAt'>) => void
  onCancel?: () => void
}

export function CreationWizard({ initialData, onSave, onCancel }: CreationWizardProps) {
  const [currentStep, setCurrentStep] = useState(1)
  const totalSteps = 6

  const [visualIdentity, setVisualIdentity] = useState<Partial<VisualIdentity>>(
    initialData?.visualIdentity || {}
  )
  const [personality, setPersonality] = useState<Partial<PersonalityTraits>>(
    initialData?.personality || {}
  )
  const [voice, setVoice] = useState<Partial<VoiceSettings>>(initialData?.voice || {})
  const [boundaries, setBoundaries] = useState<Partial<Boundaries>>(
    initialData?.boundaries || {}
  )
  const [brandRules, setBrandRules] = useState<Partial<BrandRules>>(
    initialData?.brandRules || {}
  )

  const stepLabels = [
    'Visual Identity',
    'Personality Architecture',
    'Voice & Language',
    'Boundaries',
    'Brand Rules',
    'Preview',
  ]

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleVisualIdentityApprove = (data: VisualIdentity) => {
    setVisualIdentity(data)
    handleNext()
  }

  const handlePersonalityUpdate = (data: PersonalityTraits) => {
    setPersonality(data)
    handleNext()
  }

  const handleVoiceUpdate = (data: VoiceSettings) => {
    setVoice(data)
    handleNext()
  }

  const handleBoundariesUpdate = (data: Boundaries) => {
    setBoundaries(data)
    handleNext()
  }

  const handleBrandRulesUpdate = (data: BrandRules) => {
    setBrandRules(data)
    handleNext()
  }

  const handleSave = (influencer: Omit<Influencer, 'id' | 'createdAt' | 'updatedAt'>) => {
    onSave?.(influencer)
  }

  const isStepComplete = (step: number) => {
    switch (step) {
      case 1:
        return !!visualIdentity.foundationImageUrl
      case 2:
        return !!personality.confidence
      case 3:
        return !!voice.formalityLevel
      case 4:
        return !!boundaries.topicsToAvoid
      case 5:
        return !!brandRules.visualStandards
      default:
        return false
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-6 md:p-8 lg:p-12">
      <div className="max-w-4xl mx-auto">
        {/* Progress Indicator */}
        <WizardProgress
          currentStep={currentStep}
          totalSteps={totalSteps}
          stepLabels={stepLabels}
        />

        {/* Step Content */}
        <div className="bg-slate-100 dark:bg-slate-900/50 rounded-2xl p-6 md:p-8 mb-6">
          {currentStep === 1 && (
            <VisualIdentityStep
              data={visualIdentity}
              onApprove={handleVisualIdentityApprove}
              currentStep={currentStep}
              totalSteps={totalSteps}
            />
          )}

          {currentStep === 2 && (
            <PersonalityStep
              data={personality}
              onUpdate={handlePersonalityUpdate}
              currentStep={currentStep}
              totalSteps={totalSteps}
            />
          )}

          {currentStep === 3 && (
            <VoiceStep
              data={voice}
              onUpdate={handleVoiceUpdate}
              currentStep={currentStep}
              totalSteps={totalSteps}
            />
          )}

          {currentStep === 4 && (
            <BoundariesStep
              data={boundaries}
              onUpdate={handleBoundariesUpdate}
              currentStep={currentStep}
              totalSteps={totalSteps}
            />
          )}

          {currentStep === 5 && (
            <BrandRulesStep
              data={brandRules}
              onUpdate={handleBrandRulesUpdate}
              currentStep={currentStep}
              totalSteps={totalSteps}
            />
          )}

          {currentStep === 6 && (
            <PreviewStep
              influencer={{
                name: initialData?.name || 'New Influencer',
                status: initialData?.status || 'draft',
                niche: initialData?.niche || 'General',
                visualIdentity: visualIdentity as VisualIdentity,
                personality: personality as PersonalityTraits,
                voice: voice as VoiceSettings,
                boundaries: boundaries as Boundaries,
                brandRules: brandRules as BrandRules,
              }}
              onSave={handleSave}
              currentStep={currentStep}
              totalSteps={totalSteps}
            />
          )}
        </div>

        {/* Navigation */}
        {currentStep < 6 && (
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6">
            <WizardNavigation
              currentStep={currentStep}
              totalSteps={totalSteps}
              onBack={handleBack}
              onNext={handleNext}
              onCancel={onCancel}
              nextLabel={currentStep === totalSteps ? 'Preview' : 'Next'}
              nextDisabled={!isStepComplete(currentStep)}
            />
          </div>
        )}
      </div>
    </div>
  )
}
