import React from 'react';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { StylePreset } from '../playground-types';

interface StylePresetsSectionProps {
  presets: StylePreset[];
  activeName: string | null;
  onApply: (preset: StylePreset) => void;
}

export const StylePresetsSection: React.FC<StylePresetsSectionProps> = ({
  presets,
  activeName,
  onApply,
}) => (
  <div className="flex min-w-0 flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
      Presets
    </span>
    <div
      role="group"
      aria-label="Style presets"
      className="-mx-1 flex min-w-0 flex-1 gap-2 overflow-x-auto px-1 pb-1"
    >
      {presets.map((preset) => {
        const active = activeName === preset.name;
        return (
          <button
            key={preset.name}
            type="button"
            aria-pressed={active}
            onClick={() => onApply(preset)}
            className={cn(
              'inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring',
              active
                ? 'border-primary/40 bg-primary/15 text-primary'
                : 'border-border/50 bg-background/40 text-muted-foreground hover:bg-accent hover:text-accent-foreground'
            )}
          >
            {active && <Check className="h-3.5 w-3.5" aria-hidden />}
            {preset.name}
          </button>
        );
      })}
    </div>
  </div>
);
