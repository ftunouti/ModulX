'use client';

import { cn } from '@/lib/utils';

interface ProgressBarProps {
  totalSteps: number;
  currentStep: number;
  stepLabels?: string[];
  className?: string;
}

export function ProgressBar({
  totalSteps,
  currentStep,
  stepLabels,
  className,
}: ProgressBarProps) {
  const progress = ((currentStep - 1) / (totalSteps - 1)) * 100;

  return (
    <div className={cn('w-full', className)}>
      <div className="relative h-1.5 bg-gray-200 rounded-full overflow-hidden" role="progressbar" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100}>
        <div
          className="h-full bg-primary-600 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
      {stepLabels && (
        <div className="flex justify-between mt-4">
          {stepLabels.map((label, index) => {
            const stepNumber = index + 1;
            const isComplete = stepNumber < currentStep;
            const isCurrent = stepNumber === currentStep;
            
            return (
              <div
                key={label}
                className={cn(
                  'flex flex-col items-center text-xs font-medium transition-colors duration-200',
                  isComplete ? 'text-primary-600' : isCurrent ? 'text-primary-600' : 'text-gray-400'
                )}
              >
                <div
                  className={cn(
                    'relative w-8 h-8 rounded-full flex items-center justify-center mb-1.5 transition-all duration-200',
                    isComplete
                      ? 'bg-primary-600 text-white border-2 border-primary-600'
                      : isCurrent
                      ? 'bg-primary-600 text-white border-2 border-primary-600 ring-4 ring-primary-100'
                      : 'bg-white text-gray-400 border-2 border-gray-300'
                  )}
                >
                  {isComplete ? (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <span className="text-xs font-bold">{stepNumber}</span>
                  )}
                </div>
                <span className="text-center max-w-[80px] truncate">{label}</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}