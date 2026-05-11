import React, { useMemo } from 'react';
import { Copy } from 'lucide-react';
import { CreativeText } from 'react-creative-text';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import type { BackgroundStyle, PlaygroundTextProps } from '../playground-types';
import { BACKGROUND_CLASSES } from '../playground-types';
import { buildReactSnippet } from '../playground-export';

interface PlaygroundLivePreviewProps {
  playgroundProps: PlaygroundTextProps;
  backgroundStyle: BackgroundStyle;
  onBackgroundChange: (v: BackgroundStyle) => void;
}

export const PlaygroundLivePreview: React.FC<PlaygroundLivePreviewProps> = ({
  playgroundProps,
  backgroundStyle,
  onBackgroundChange,
}) => {
  const creativeProps = useMemo(() => {
    const { gradient, ...rest } = playgroundProps;
    return {
      ...rest,
      ...(gradient ? { gradient } : {}),
    };
  }, [playgroundProps]);

  const copySnippet = () => {
    const snippet = buildReactSnippet(playgroundProps);
    void navigator.clipboard.writeText(snippet).then(
      () => toast.success('React snippet copied to clipboard'),
      () => toast.error('Could not copy — check browser permissions')
    );
  };

  return (
    <Card className="flex min-h-[560px] flex-col overflow-hidden border-border/60 bg-card/90 shadow-lg backdrop-blur-sm lg:min-h-[640px]">
      <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-3 border-b border-border/40 bg-muted/15 pb-4">
        <CardTitle className="text-lg font-semibold">Live preview</CardTitle>
        <div className="flex flex-wrap items-center gap-2">
          <Select
            value={backgroundStyle}
            onValueChange={(v) => onBackgroundChange(v as BackgroundStyle)}
          >
            <SelectTrigger
              className="h-10 w-[140px]"
              aria-label="Preview background"
            >
              <SelectValue placeholder="Background" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="dark">Studio dark</SelectItem>
              <SelectItem value="light">Paper light</SelectItem>
              <SelectItem value="colorful">Aurora</SelectItem>
              <SelectItem value="sunset">Sunset</SelectItem>
            </SelectContent>
          </Select>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="h-10 gap-2"
            title="Copy React code for current settings"
            onClick={copySnippet}
          >
            <Copy className="h-4 w-4" aria-hidden />
            <span className="hidden sm:inline">Copy code</span>
          </Button>
        </div>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col p-0">
        <div
          className={cn(
            'relative flex flex-1 items-center justify-center p-6 sm:p-10',
            BACKGROUND_CLASSES[backgroundStyle]
          )}
        >
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.25)_100%)]"
            aria-hidden
          />
          <div className="relative z-10 flex max-w-full justify-center px-2">
            <div
              className={cn(
                'rounded-2xl border border-white/10 bg-black/10 px-6 py-8 shadow-2xl backdrop-blur-md sm:px-10 sm:py-10',
                backgroundStyle === 'light' &&
                  'border-slate-200/80 bg-white/40 shadow-slate-900/10'
              )}
            >
              <CreativeText {...creativeProps} />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
