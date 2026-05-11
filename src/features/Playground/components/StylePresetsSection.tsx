import React from 'react';
import { Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { StylePreset } from '../playground-types';

interface StylePresetsSectionProps {
  presets: StylePreset[];
  onApply: (preset: StylePreset) => void;
}

export const StylePresetsSection: React.FC<StylePresetsSectionProps> = ({
  presets,
  onApply,
}) => (
  <Card className="mb-6 overflow-hidden border-border/60 bg-gradient-to-br from-card to-card/80 shadow-lg shadow-primary/5">
    <CardHeader className="border-b border-border/40 bg-muted/20 pb-4">
      <CardTitle className="flex items-center gap-2 text-lg font-semibold">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/15 text-primary">
          <Sparkles className="h-5 w-5" aria-hidden />
        </span>
        Style presets
      </CardTitle>
      <p className="text-sm text-muted-foreground">
        One tap applies a curated look; you can still fine-tune every value.
      </p>
    </CardHeader>
    <CardContent className="pt-5">
      <div className="flex flex-wrap gap-2">
        {presets.map((preset) => (
          <Badge
            key={preset.name}
            variant="secondary"
            className="cursor-pointer border border-transparent px-3 py-1.5 text-sm font-medium transition-all hover:border-primary/40 hover:bg-primary hover:text-primary-foreground hover:shadow-md"
            onClick={() => onApply(preset)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onApply(preset);
              }
            }}
            role="button"
            tabIndex={0}
          >
            {preset.name}
          </Badge>
        ))}
      </div>
    </CardContent>
  </Card>
);
