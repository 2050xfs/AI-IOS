import { ChevronLeft, ChevronRight, X } from 'lucide-react'

interface WizardNavigationProps {
  currentStep: number
  totalSteps: number
  onBack?: () => void
  onNext?: () => void
  onCancel?: () => void
  nextLabel?: string
  nextDisabled?: boolean
}

export function WizardNavigation({
  currentStep,
  totalSteps,
  onBack,
  onNext,
  onCancel,
  nextLabel = 'Next',
  nextDisabled = false,
}: WizardNavigationProps) {
  const isFirstStep = currentStep === 1
  const isLastStep = currentStep === totalSteps

  return (
    <div className="flex items-center justify-between pt-6 border-t border-slate-200 dark:border-slate-800">
      {/* Back button */}
      <button
        onClick={onBack}
        disabled={isFirstStep}
        className={`
          px-5 py-2.5 rounded-lg font-medium transition-all flex items-center gap-2
          ${
            isFirstStep
              ? 'opacity-0 pointer-events-none'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
          }
        `}
      >
        <ChevronLeft className="w-4 h-4" />
        <span>Back</span>
      </button>

      {/* Cancel button */}
      <button
        onClick={onCancel}
        className="px-4 py-2.5 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 font-medium transition-colors flex items-center gap-2"
      >
        <X className="w-4 h-4" />
        <span className="hidden sm:inline">Cancel</span>
      </button>

      {/* Next button */}
      <button
        onClick={onNext}
        disabled={nextDisabled}
        className={`
          group relative px-6 py-2.5 rounded-lg font-semibold transition-all flex items-center gap-2
          ${
            nextDisabled
              ? 'bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed'
              : 'bg-gradient-to-r from-fuchsia-600 to-fuchsia-700 hover:from-fuchsia-500 hover:to-fuchsia-600 text-white shadow-lg hover:shadow-fuchsia-500/50'
          }
        `}
      >
        <span>{nextLabel}</span>
        <ChevronRight className="w-4 h-4" />
        {!nextDisabled && (
          <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-fuchsia-400 to-cyan-400 opacity-0 group-hover:opacity-20 blur-xl transition-opacity" />
        )}
      </button>
    </div>
  )
}
