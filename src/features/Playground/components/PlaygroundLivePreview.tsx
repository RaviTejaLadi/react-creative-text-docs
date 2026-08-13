import React, { useMemo, useRef, useState } from 'react';
import { Maximize2, Minimize2, Type } from 'lucide-react';
import { CreativeText } from 'react-creative-text';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import type { BackgroundStyle, PlaygroundTextProps } from '../playground-types';
import { BACKGROUND_CLASSES } from '../playground-types';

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
  const [expanded, setExpanded] = useState(false);

  const creativeProps = useMemo(() => {
    const { gradient, ...rest } = playgroundProps;
    return {
      ...rest,
      ...(gradient ? { gradient } : {}),
    };
  }, [playgroundProps]);

  const meta = useMemo(() => {
    const items = [
      playgroundProps.fontFamily,
      `${playgroundProps.fontSize}px`,
      playgroundProps.gradient ? 'gradient' : playgroundProps.color,
    ];
    if (playgroundProps.strokeWidth > 0) {
      items.push(`stroke ${playgroundProps.strokeWidth}px`);
    }
    if (playgroundProps.shadow) items.push('shadow');
    if (playgroundProps.rotation !== 0) {
      items.push(`${Math.round(playgroundProps.rotation)}°`);
    }
    return items;
  }, [playgroundProps]);

  return (
    <section className="min-w-0 overflow-hidden rounded-xl border border-border/45 bg-card/60">
      <div className="flex flex-col gap-3 border-b border-border/40 p-3 sm:flex-row sm:items-center sm:p-4">
        <div className="relative min-w-0 flex-1">
          <Type
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden
          />
          <Input
            ref={inputRef}
            value={text}
            onChange={(event) => onTextChange(event.target.value)}
            placeholder="Type a headline…"
            aria-label="Headline text"
            className="h-10 border-border/50 pl-9"
          />
        </div>

        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label="Preview background"
            className="flex items-center gap-1 rounded-lg border border-border/45 bg-muted/40 p-1"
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
                  'h-6 w-6 rounded-md border border-black/5 transition-transform hover:scale-105',
                  BACKGROUND_CLASSES[bg.id],
                  backgroundStyle === bg.id &&
                    'ring-2 ring-primary ring-offset-1 ring-offset-background'
                )}
              />
            ))}
          </div>

          <Button
            type="button"
            variant="outline"
            size="icon"
            title={expanded ? 'Shrink preview' : 'Expand preview'}
            aria-label={expanded ? 'Shrink preview' : 'Expand preview'}
            onClick={() => setExpanded((prev) => !prev)}
          >
            {expanded ? <Minimize2 aria-hidden /> : <Maximize2 aria-hidden />}
          </Button>
        </div>
      </div>

      <div
        role="presentation"
        onClick={() => inputRef.current?.focus()}
        className={cn(
          'relative flex cursor-text items-center justify-center overflow-hidden p-4 transition-[min-height] duration-300 sm:p-8',
          BACKGROUND_CLASSES[backgroundStyle],
          expanded
            ? 'min-h-[380px] sm:min-h-[560px]'
            : 'min-h-[260px] sm:min-h-[360px]'
        )}
      >
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.28)_100%)]"
          aria-hidden
        />
        <div className="relative z-10 flex min-w-0 max-w-full justify-center overflow-x-auto px-1 sm:px-2">
          <CreativeText {...creativeProps} />
        </div>
      </div>

      <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1 border-t border-border/40 bg-muted/20 px-4 py-2">
        {meta.map((item, index) => (
          <React.Fragment key={`${item}-${index}`}>
            {index > 0 && (
              <span className="text-border" aria-hidden>
                •
              </span>
            )}
            <span className="font-mono text-[11px] text-muted-foreground">
              {item}
            </span>
          </React.Fragment>
        ))}
      </div>
    </section>
  );
};
