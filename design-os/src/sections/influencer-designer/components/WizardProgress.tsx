// Design tokens: fuchsia (primary), cyan (secondary), slate (neutral)
// Typography: Space Grotesk (headings), Inter (body)

import { Check } from 'lucide-react'

interface WizardProgressProps {
  currentStep: number
  totalSteps: number
  stepLabels: string[]
}

export function WizardProgress({ currentStep, totalSteps, stepLabels }: WizardProgressProps) {
  return (
    <div className="mb-8">
      {/* Step indicator dots */}
      <div className="flex items-center justify-center gap-2 mb-4">
        {Array.from({ length: totalSteps }, (_, i) => i + 1).map((step) => {
          const isCompleted = step < currentStep
          const isCurrent = step === currentStep
          const isUpcoming = step > currentStep

          return (
            <div key={step} className="flex items-center">
              <div
                className={`
                  relative flex items-center justify-center w-10 h-10 rounded-full transition-all duration-300
                  ${isCurrent ? 'bg-gradient-to-br from-fuchsia-600 to-cyan-500 shadow-lg shadow-fuchsia-500/50 scale-110' : ''}
                  ${isCompleted ? 'bg-gradient-to-br from-fuchsia-500 to-fuchsia-600' : ''}
                  ${isUpcoming ? 'bg-slate-200 dark:bg-slate-800' : ''}
                `}
              >
                {isCompleted ? (
                  <Check className="w-5 h-5 text-white" />
                ) : (
                  <span
                    className={`
                      text-sm font-bold
                      ${isCurrent ? 'text-white' : ''}
                      ${isUpcoming ? 'text-slate-400 dark:text-slate-600' : 'text-white'}
                    `}
                  >
                    {step}
                  </span>
                )}
                {isCurrent && (
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-fuchsia-400 to-cyan-400 animate-pulse opacity-30 blur-md" />
                )}
              </div>
              {step < totalSteps && (
                <div
                  className={`
                    w-12 h-0.5 mx-1 transition-all duration-300
                    ${step < currentStep ? 'bg-gradient-to-r from-fuchsia-500 to-cyan-500' : 'bg-slate-200 dark:bg-slate-800'}
                  `}
                />
              )}
            </div>
          )
        })}
      </div>

      {/* Current step label */}
      <div className="text-center">
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">
          Step {currentStep} of {totalSteps}
        </p>
        <h2 className="text-2xl font-bold bg-gradient-to-r from-fuchsia-600 to-cyan-500 bg-clip-text text-transparent">
          {stepLabels[currentStep - 1]}
        </h2>
      </div>
    </div>
  )
}
