import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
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
      value={value}
      aria-label={ariaLabel}
      onValueChange={(next) => {
        if (next) onChange(next as T);
      }}
      className={cn('border border-border/45', className)}
    >
      {options.map((option) => (
        <ToggleGroupItem
          key={option.value}
          value={option.value}
          aria-label={option.label}
        >
          {option.label}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
