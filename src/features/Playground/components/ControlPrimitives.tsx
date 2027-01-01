import React from 'react';
import { Badge, Box, Text } from 'kalki-ui';
import {
  FieldInput,
  FieldLabel,
  FieldSlider,
  FieldSwitch,
} from '@/components/fields';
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
    <div className="flex items-center justify-between gap-2">
      <FieldLabel
        htmlFor={htmlFor}
        className="text-[11px] font-semibold uppercase tracking-[0.1em] text-muted-foreground"
      >
        {label}
      </FieldLabel>
      {value !== undefined && (
        <Badge
          variant="secondary"
          size="sm"
          className="px-1.5 py-0.5 font-mono text-[10.5px] tabular-nums"
        >
          {value}
        </Badge>
      )}
    </div>
    {children}
    {hint && (
      <Text
        size="xs"
        variant="secondary"
        className="text-[11.5px] leading-relaxed text-muted-foreground"
      >
        {hint}
      </Text>
    )}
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
  <FieldSlider
    value={value}
    min={min}
    max={max}
    step={step}
    aria-label={ariaLabel}
    onChange={onChange}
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
      <FieldInput
        type="color"
        value={FULL_HEX.test(value) ? value : fallback}
        onChange={(event) => onChange(event.target.value)}
        aria-label={`${label} swatch`}
        className="h-8 w-10 shrink-0 cursor-pointer p-0.5"
      />
      <FieldInput
        id={id}
        value={value}
        placeholder={fallback}
        spellCheck={false}
        onChange={(event) => {
          const next = event.target.value;
          if (next === '' || PARTIAL_HEX.test(next)) onChange(next);
        }}
        className="h-8 min-w-0 flex-1 font-mono text-xs uppercase"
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
  <Box
    display="flex"
    alignItems="center"
    justifyContent="between"
    outlined
    rounded
    className={cn(
      'min-w-0 gap-4 bg-card/70 px-3.5 py-2.5 shadow-[var(--mac-shadow-xs)]',
      className
    )}
  >
    <div className="min-w-0">
      <FieldLabel
        htmlFor={id}
        className="cursor-pointer text-[13px] font-medium text-foreground"
      >
        {label}
      </FieldLabel>
      <Text
        size="xs"
        variant="secondary"
        className="mt-0.5 text-[11.5px] text-muted-foreground"
      >
        {hint}
      </Text>
    </div>
    <FieldSwitch id={id} checked={checked} onCheckedChange={onCheckedChange} />
  </Box>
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
  <Box
    outlined
    rounded
    className={cn('min-w-0 bg-muted/30 p-3.5 sm:p-4', className)}
  >
    <Text
      size="xs"
      variant="secondary"
      className="mb-3 text-[11px] font-semibold uppercase tracking-[0.1em] text-muted-foreground"
    >
      {title}
    </Text>
    <div className="grid min-w-0 gap-x-4 gap-y-3.5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-1">
      {children}
    </div>
  </Box>
);
