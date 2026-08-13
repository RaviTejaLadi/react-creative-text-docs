import React from 'react';
import { RotateCcw, Shuffle, Sparkles } from 'lucide-react';
import { Button } from 'kalki-ui';

interface PlaygroundHeaderProps {
  onReset: () => void;
  onRandomize: () => void;
}

export const PlaygroundHeader: React.FC<PlaygroundHeaderProps> = ({
  onReset,
  onRandomize,
}) => (
  <div className="mb-6 flex flex-col gap-4 sm:mb-8 lg:flex-row lg:items-start lg:justify-between">
    <div className="min-w-0 space-y-3">
      <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
        <Sparkles className="h-3.5 w-3.5" aria-hidden />
        Live playground
      </div>
      <h2 className="text-balance text-2xl font-bold tracking-tight text-foreground sm:text-3xl md:text-4xl">
        Creative Text Playground
      </h2>
      <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
        Shape headlines with fonts, gradients, strokes, shadows, and transforms.
        Adjust controls on the left; the preview updates as you go.
      </p>
    </div>
    <div className="flex w-full flex-shrink-0 flex-wrap gap-2 sm:w-auto">
      <Button
        type="button"
        variant="outline"
        className="flex-1 sm:flex-none"
        onClick={onReset}
      >
        <RotateCcw className="mr-2 h-4 w-4" aria-hidden />
        Reset
      </Button>
      <Button
        type="button"
        className="flex-1 sm:flex-none"
        onClick={onRandomize}
      >
        <Shuffle className="mr-2 h-4 w-4" aria-hidden />
        Surprise me
      </Button>
    </div>
  </div>
);
