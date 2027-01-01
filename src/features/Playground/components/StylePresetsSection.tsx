import React from 'react';
import { Text, ToggleGroup, ToggleGroupItem } from 'kalki-ui';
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
  <div className="flex min-w-0 flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
    <Text
      size="xs"
      variant="secondary"
      className="shrink-0 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground"
    >
      Presets
    </Text>
    <ToggleGroup
      type="single"
      size="sm"
      value={activeName ? [activeName] : []}
      aria-label="Style presets"
      onValueChange={(next) => {
        const picked = presets.find((pr) => pr.name === next[0]);
        if (picked) onApply(picked);
      }}
      className="min-w-0 flex-1 flex-wrap justify-start"
    >
      {presets.map((preset) => (
        <ToggleGroupItem
          key={preset.name}
          value={preset.name}
          className="h-6 whitespace-nowrap px-2.5 text-[11.5px]"
        >
          {preset.name}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  </div>
);
