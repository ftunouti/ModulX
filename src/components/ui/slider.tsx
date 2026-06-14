'use client';

import { forwardRef, InputHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export interface SliderProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  value: number[];
  onValueChange: (value: number[]) => void;
  min?: number;
  max?: number;
  step?: number;
  className?: string;
}

const Slider = forwardRef<HTMLInputElement, SliderProps>(
  (
    {
      label,
      value,
      onValueChange,
      min = 0,
      max = 100,
      step = 1,
      className,
      disabled,
      ...props
    },
    ref
  ) => {
    const percentage = ((value[0] - min) / (max - min)) * 100;

    return (
      <div className={cn('w-full', className)} role="slider" aria-valuemin={min} aria-valuemax={max} aria-valuenow={value[0]}>
        {label && (
          <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>
        )}
        <div className="relative">
          <div
            className="relative h-2 bg-gray-200 rounded-full overflow-hidden"
            style={{ background: `linear-gradient(to right, #1E40AF ${percentage}%, #e5e7eb ${percentage}%)` }}
          >
            <input
              ref={ref}
              type="range"
              min={min}
              max={max}
              step={step}
              value={value[0]}
              onChange={(e) => onValueChange([Number(e.target.value)])}
              className="absolute inset-0 w-full h-full appearance-none bg-transparent cursor-pointer focus:outline-none"
              disabled={disabled}
              {...props}
            />
          </div>
        </div>
      </div>
    );
  }
);

Slider.displayName = 'Slider';

export { Slider };