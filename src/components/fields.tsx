import * as React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';

export const FieldLabel = Label;
export const FieldInput = Input;
export const FieldTextarea = Textarea;
export const FieldSwitch = Switch;

type FieldSliderProps = {
  value?: number | string;
  min?: number | string;
  max?: number | string;
  step?: number | string;
  className?: string;
  onChange?: (event: { target: { value: string } }) => void;
};

export function FieldSlider({
  value,
  min,
  max,
  step,
  className,
  onChange,
}: FieldSliderProps) {
  return (
    <Slider
      min={Number(min)}
      max={Number(max)}
      step={Number(step)}
      value={[Number(value)]}
      onValueChange={([next]) => onChange?.({ target: { value: String(next) } })}
      className={className}
    />
  );
}

type FieldSelectProps = {
  value?: string;
  onChange?: (event: { target: { value: string } }) => void;
  className?: string;
  children?: React.ReactNode;
  'aria-label'?: string;
};

export function FieldSelect({
  value,
  onChange,
  className,
  children,
  'aria-label': ariaLabel,
}: FieldSelectProps) {
  const items = React.Children.toArray(children).flatMap((child) => {
    if (!React.isValidElement<{ value?: string; children?: React.ReactNode }>(child)) {
      return [];
    }
    if (child.type !== 'option' || child.props.value == null) {
      return [];
    }
    return [
      {
        value: String(child.props.value),
        label: child.props.children,
      },
    ];
  });

  return (
    <Select
      value={value}
      onValueChange={(next) => onChange?.({ target: { value: next } })}
    >
      <SelectTrigger className={cn('h-9', className)} aria-label={ariaLabel}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {items.map((item) => (
          <SelectItem key={item.value} value={item.value}>
            {item.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
