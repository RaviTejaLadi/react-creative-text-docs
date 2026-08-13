import React, { useMemo, useRef } from 'react';
import { Copy } from 'lucide-react';
import { CreativeText } from 'react-creative-text';
import { Button, Card, CardContent, CardHeader, CardTitle } from 'kalki-ui';
import { toast } from 'kalki-ui-toast';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import type { BackgroundStyle, PlaygroundTextProps } from '../playground-types';
import { BACKGROUND_CLASSES } from '../playground-types';
import { buildReactSnippet } from '../playground-export';

const BACKGROUNDS: { id: BackgroundStyle; label: string }[] = [
  { id: 'dark', label: 'Studio' },
  { id: 'light', label: 'Paper' },
  { id: 'colorful', label: 'Aurora' },
  { id: 'sunset', label: 'Sunset' },
];

interface PlaygroundLivePreviewProps {
  text: string;
  onTextChange: (value: string) => void;
  playgroundProps: PlaygroundTextProps;
  backgroundStyle: BackgroundStyle;
  onBackgroundChange: (v: BackgroundStyle) => void;
}

export const PlaygroundLivePreview: React.FC<PlaygroundLivePreviewProps> = ({
  text,
  onTextChange,
  playgroundProps,
  backgroundStyle,
  onBackgroundChange,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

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
    <Card className="flex min-h-[320px] min-w-0 flex-col overflow-hidden border-border/45 bg-card/90 shadow-none sm:min-h-[420px] lg:min-h-[520px]">
      <CardHeader className="flex flex-col gap-3 border-b border-border/35 bg-muted/15 pb-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <CardTitle className="text-lg font-semibold">Live preview</CardTitle>
        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Preview background"
            className="flex items-center gap-1 rounded-md border border-border/45 bg-muted/35 p-1"
          >
            {BACKGROUNDS.map((bg) => (
              <button
                key={bg.id}
                type="button"
                title={bg.label}
                aria-label={bg.label}
                aria-pressed={backgroundStyle === bg.id}
                onClick={() => onBackgroundChange(bg.id)}
                className={cn(
                  'h-7 w-7 rounded-sm border border-black/5 transition-transform hover:scale-[1.04]',
                  BACKGROUND_CLASSES[bg.id],
                  backgroundStyle === bg.id &&
                    'ring-2 ring-primary ring-offset-2 ring-offset-background'
                )}
              />
            ))}
          </div>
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
          role="presentation"
          onClick={() => inputRef.current?.focus()}
          className={cn(
            'relative flex min-h-[240px] flex-1 cursor-text items-center justify-center overflow-hidden p-4 sm:min-h-[320px] sm:p-8',
            BACKGROUND_CLASSES[backgroundStyle]
          )}
        >
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.25)_100%)]"
            aria-hidden
          />
          <div className="relative z-10 flex max-w-full justify-center px-1 sm:px-2">
            <div
              className={cn(
                'max-w-full overflow-x-auto rounded-lg border border-border/30 bg-black/15 px-4 py-6 shadow-2xl backdrop-blur-md sm:px-8 sm:py-8',
                backgroundStyle === 'light' &&
                  'border-border/50 bg-white/40 shadow-slate-900/10'
              )}
            >
              <CreativeText {...creativeProps} />
            </div>
          </div>
        </div>
        <div className="border-t border-border/35 bg-muted/20 p-3">
          <label className="sr-only" htmlFor="playground-headline">
            Headline text
          </label>
          <Input
            id="playground-headline"
            ref={inputRef}
            value={text}
            onChange={(event) => onTextChange(event.target.value)}
            placeholder="Type a headline…"
            className="h-11 border-border/45 bg-background/80"
          />
        </div>
      </CardContent>
    </Card>
  );
};
