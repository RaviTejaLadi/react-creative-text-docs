import * as React from 'react';
import { cn } from '@/lib/utils';

export const FieldLabel = React.forwardRef<
  HTMLLabelElement,
  React.LabelHTMLAttributes<HTMLLabelElement>
>(({ className, ...props }, ref) => (
  <label
    ref={ref}
    className={cn(
      'text-xs font-medium leading-none text-foreground peer-disabled:cursor-not-allowed peer-disabled:opacity-70',
      className
    )}
    {...props}
  />
));
FieldLabel.displayName = 'FieldLabel';

export const FieldInput = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, type = 'text', ...props }, ref) => (
  <input
    ref={ref}
    type={type}
    className={cn(
      'mac-control flex w-full px-2.5 py-1 transition-colors placeholder:text-muted-foreground/75 hover:bg-muted/35 focus-visible:border-primary focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-45',
      type === 'color' && 'cursor-pointer p-1',
      className
    )}
    {...props}
  />
));
FieldInput.displayName = 'FieldInput';

export const FieldTextarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      'flex min-h-[34px] w-full resize-none rounded-[7px] border border-input bg-card px-2.5 py-1.5 text-[13px] font-medium text-foreground shadow-[var(--mac-shadow-xs)] transition-colors placeholder:text-muted-foreground/75 hover:bg-muted/30 focus-visible:border-primary focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-45',
      className
    )}
    {...props}
  />
));
FieldTextarea.displayName = 'FieldTextarea';

interface FieldSwitchProps {
  id?: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  disabled?: boolean;
  'aria-label'?: string;
  className?: string;
}

export const FieldSwitch: React.FC<FieldSwitchProps> = ({
  id,
  checked,
  onCheckedChange,
  disabled,
  'aria-label': ariaLabel,
  className,
}) => (
  <label
    className={cn(
      'mac-switch',
      disabled && 'cursor-not-allowed opacity-50',
      className
    )}
  >
    <input
      id={id}
      type="checkbox"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      checked={checked}
      disabled={disabled}
      onChange={(e) => onCheckedChange(e.target.checked)}
    />
    <span className="mac-switch-track" aria-hidden="true" />
  </label>
);

interface FieldSliderProps {
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
  'aria-label'?: string;
  id?: string;
  className?: string;
}

export const FieldSlider: React.FC<FieldSliderProps> = ({
  value,
  min,
  max,
  step,
  onChange,
  'aria-label': ariaLabel,
  id,
  className,
}) => {
  const pct = max > min ? ((value - min) / (max - min)) * 100 : 0;
  return (
    <input
      id={id}
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      aria-label={ariaLabel}
      onChange={(e) => onChange(Number(e.target.value))}
      style={
        {
          '--range-progress': `${Math.max(0, Math.min(100, pct))}%`,
        } as React.CSSProperties
      }
      className={cn('mac-range', className)}
    />
  );
};
