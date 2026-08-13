import React from 'react';
import { RotateCcw, Shuffle, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface PlaygroundHeaderProps {
  onReset: () => void;
  onRandomize: () => void;
}

export const PlaygroundHeader: React.FC<PlaygroundHeaderProps> = ({
  onReset,
  onRandomize,
}) => (
  <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
    <div className="min-w-0 space-y-2">
      <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
        <Sparkles className="h-3.5 w-3.5" aria-hidden />
        Live playground
      </div>
      <h2 className="text-balance text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
        Creative Text Playground
      </h2>
      <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
        Pick a preset, type your headline, then fine-tune typography, color,
        effects and transforms. Everything updates live.
      </p>
    </div>

    <div className="flex flex-shrink-0 gap-2">
      <Button type="button" variant="outline" onClick={onReset}>
        <RotateCcw aria-hidden />
        Reset
      </Button>
      <Button type="button" onClick={onRandomize}>
        <Shuffle aria-hidden />
        Surprise me
      </Button>
    </div>
  </div>
);
