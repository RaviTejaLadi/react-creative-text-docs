import { ToggleGroup, ToggleGroupItem } from 'kalki-ui';
import { cn } from '@/lib/utils';

export type OptionPill<T extends string> = {
  value: T;
  label: string;
};

interface OptionPillsProps<T extends string> {
  value: T;
  onChange: (value: T) => void;
  options: OptionPill<T>[];
  className?: string;
  'aria-label'?: string;
}

export function OptionPills<T extends string>({
  value,
  onChange,
  options,
  className,
  'aria-label': ariaLabel,
}: OptionPillsProps<T>) {
  return (
    <ToggleGroup
      type="single"
      size="sm"
      value={[value]}
      aria-label={ariaLabel}
      onValueChange={(next) => {
        const selected = next[0];
        if (selected) onChange(selected as T);
      }}
      className={cn('w-full justify-start', className)}
    >
      {options.map((option) => (
        <ToggleGroupItem
          key={option.value}
          value={option.value}
          aria-label={option.label}
          className="text-xs"
        >
          {option.label}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
