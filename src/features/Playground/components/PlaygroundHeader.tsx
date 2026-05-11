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
  <div className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
    <div className="space-y-3">
      <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary shadow-sm">
        <Sparkles className="h-3.5 w-3.5" aria-hidden />
        Live playground
      </div>
      <h1 className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
        Creative Text Playground
      </h1>
      <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
        Shape headlines with fonts, gradients, strokes, shadows, and transforms.
        Adjust controls on the left; the preview updates as you go.
      </p>
    </div>
    <div className="flex flex-shrink-0 flex-wrap gap-2">
      <Button
        type="button"
        variant="outline"
        size="default"
        className="border-border/80 bg-background/60 shadow-sm backdrop-blur-sm"
        onClick={onReset}
      >
        <RotateCcw className="mr-2 h-4 w-4" aria-hidden />
        Reset
      </Button>
      <Button
        type="button"
        size="default"
        className="shadow-md"
        onClick={onRandomize}
      >
        <Shuffle className="mr-2 h-4 w-4" aria-hidden />
        Surprise me
      </Button>
    </div>
  </div>
);
