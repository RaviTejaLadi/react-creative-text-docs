import { cn } from '@/lib/utils';

export type OptionPill<T extends string> = {
  value: T;
  label: string;
};

interface OptionPillsProps<T extends string> {
  value: T;
  onChange: (value: T) => void;
  options: OptionPill<T>[];
  'aria-label'?: string;
}

export function OptionPills<T extends string>({
  value,
  onChange,
  options,
  'aria-label': ariaLabel,
}: OptionPillsProps<T>) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className="flex flex-wrap gap-1.5"
    >
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(option.value)}
            className={cn(
              'rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors',
              selected
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-input bg-background text-muted-foreground hover:bg-accent hover:text-accent-foreground'
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
