import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';

interface ControlFieldProps {
  label: string;
  value?: React.ReactNode;
  htmlFor?: string;
  hint?: string;
  className?: string;
  children: React.ReactNode;
}

export const ControlField: React.FC<ControlFieldProps> = ({
  label,
  value,
  htmlFor,
  hint,
  className,
  children,
}) => (
  <div className={cn('min-w-0 space-y-2', className)}>
    <div className="flex items-baseline justify-between gap-2">
      <Label
        htmlFor={htmlFor}
        className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground"
      >
        {label}
      </Label>
      {value !== undefined && (
        <span className="rounded-md bg-muted/70 px-1.5 py-0.5 font-mono text-[11px] tabular-nums text-foreground ring-1 ring-inset ring-border/50">
          {value}
        </span>
      )}
    </div>
    {children}
    {hint && <p className="text-xs leading-relaxed text-muted-foreground">{hint}</p>}
  </div>
);

interface NumberSliderProps {
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
  'aria-label'?: string;
}

export const NumberSlider: React.FC<NumberSliderProps> = ({
  value,
  min,
  max,
  step,
  onChange,
  'aria-label': ariaLabel,
}) => (
  <Slider
    value={[value]}
    min={min}
    max={max}
    step={step}
    aria-label={ariaLabel}
    onValueChange={([next]) => onChange(next)}
  />
);

const FULL_HEX = /^#[0-9A-Fa-f]{6}$/;
const PARTIAL_HEX = /^#[0-9A-Fa-f]{0,6}$/;

interface ColorFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  id: string;
  fallback?: string;
  className?: string;
}

export const ColorField: React.FC<ColorFieldProps> = ({
  label,
  value,
  onChange,
  id,
  fallback = '#000000',
  className,
}) => (
  <ControlField label={label} htmlFor={id} className={className}>
    <div className="flex min-w-0 gap-2">
      <Input
        type="color"
        value={FULL_HEX.test(value) ? value : fallback}
        onChange={(event) => onChange(event.target.value)}
        aria-label={`${label} swatch`}
        className="h-9 w-12 shrink-0 cursor-pointer border-border/50 p-1"
      />
      <Input
        id={id}
        value={value}
        placeholder={fallback}
        spellCheck={false}
        onChange={(event) => {
          const next = event.target.value;
          if (next === '' || PARTIAL_HEX.test(next)) onChange(next);
        }}
        className="h-9 min-w-0 flex-1 border-border/50 font-mono text-xs uppercase"
      />
    </div>
  </ControlField>
);

interface SwitchRowProps {
  id: string;
  label: string;
  hint: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  className?: string;
}

export const SwitchRow: React.FC<SwitchRowProps> = ({
  id,
  label,
  hint,
  checked,
  onCheckedChange,
  className,
}) => (
  <div
    className={cn(
      'flex min-w-0 items-center justify-between gap-4 rounded-lg border border-border/45 bg-muted/25 px-3 py-2.5',
      className
    )}
  >
    <div className="min-w-0">
      <Label htmlFor={id} className="text-sm font-medium">
        {label}
      </Label>
      <p className="mt-0.5 text-xs text-muted-foreground">{hint}</p>
    </div>
    <Switch id={id} checked={checked} onCheckedChange={onCheckedChange} />
  </div>
);

interface SubPanelProps {
  title: string;
  className?: string;
  children: React.ReactNode;
}

export const SubPanel: React.FC<SubPanelProps> = ({
  title,
  className,
  children,
}) => (
  <div
    className={cn(
      'min-w-0 rounded-lg border border-border/45 bg-muted/20 p-3 sm:p-4',
      className
    )}
  >
    <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
      {title}
    </p>
    <div className="grid min-w-0 gap-x-5 gap-y-4 sm:grid-cols-2">{children}</div>
  </div>
);
