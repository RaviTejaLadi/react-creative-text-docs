import React, { useMemo, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  FileCode2,
  Image as ImageIcon,
  Maximize2,
  Minimize2,
  Type,
} from 'lucide-react';
import {
  Button,
  ButtonIcon,
  ButtonText,
  DotSeparator,
  Stack,
  Text,
  ToggleGroup,
  ToggleGroupItem,
} from 'kalki-ui';
import { toast } from 'kalki-ui-toast';
import {
  CreativeText,
  copyCreativeTextSvg,
  downloadCreativeTextPng,
  downloadCreativeTextSvg,
} from 'react-creative-text';
import { FieldTextarea } from '@/components/fields';
import { cn } from '@/lib/utils';
import type { BackgroundStyle, PlaygroundTextProps } from '../playground-types';
import { BACKGROUND_CLASSES } from '../playground-types';

const BACKGROUNDS: { id: BackgroundStyle; label: string }[] = [
  { id: 'dark', label: 'Studio Dark' },
  { id: 'light', label: 'Paper Light' },
  { id: 'colorful', label: 'Aurora' },
  { id: 'sunset', label: 'Sunset' },
  { id: 'checker', label: 'Transparent' },
];

interface PlaygroundLivePreviewProps {
  text: string;
  onTextChange: (value: string) => void;
  playgroundProps: PlaygroundTextProps;
  animationKey: number;
  backgroundStyle: BackgroundStyle;
  onBackgroundChange: (v: BackgroundStyle) => void;
  previewContainerRef: React.RefObject<HTMLDivElement>;
}

export const PlaygroundLivePreview: React.FC<PlaygroundLivePreviewProps> = ({
  text,
  onTextChange,
  playgroundProps,
  animationKey,
  backgroundStyle,
  onBackgroundChange,
  previewContainerRef,
}) => {
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [svgCopied, setSvgCopied] = useState(false);
  const [exportingPng, setExportingPng] = useState(false);

  const creativeProps = useMemo(() => {
    const {
      gradient,
      shadowMode: _shadowMode,
      children,
      fontSize,
      ...rest
    } = playgroundProps;
    void _shadowMode;
    return {
      ...rest,
      fontSize,
      children: children || 'Creative Text',
      ...(gradient ? { gradient } : {}),
    };
  }, [playgroundProps]);

  const meta = useMemo(() => {
    const items = [
      `${playgroundProps.fontFamily} ${playgroundProps.fontWeight}${playgroundProps.fontStyle === 'italic' ? ' Italic' : ''}`,
      `${playgroundProps.fontSize}px`,
      playgroundProps.gradient
        ? `${playgroundProps.gradient.type}${playgroundProps.gradient.animated ? ' animated' : ''} gradient`
        : playgroundProps.color,
    ];
    if (playgroundProps.strokeWidth > 0) {
      items.push(`stroke ${playgroundProps.strokeWidth}px`);
    }
    if (playgroundProps.shadow) {
      items.push(
        Array.isArray(playgroundProps.shadow)
          ? `${playgroundProps.shadow.length}-layer shadow`
          : 'shadow'
      );
    }
    if (playgroundProps.animation !== 'none') {
      items.push(`motion: ${playgroundProps.animation}`);
    }
    if (playgroundProps.rotation !== 0) {
      items.push(`${Math.round(playgroundProps.rotation)}°`);
    }
    return items;
  }, [playgroundProps]);

  const handleCopySvg = async () => {
    const ok = await copyCreativeTextSvg(previewContainerRef.current);
    if (ok) {
      setSvgCopied(true);
      toast.success('SVG markup copied');
      window.setTimeout(() => setSvgCopied(false), 1600);
    } else {
      toast.error('Unable to copy SVG');
    }
  };

  const handleDownloadSvg = async () => {
    const ok = await downloadCreativeTextSvg(
      previewContainerRef.current,
      'creative-text.svg'
    );
    if (ok) toast.success('SVG downloaded (font embedded)');
    else toast.error('SVG export failed');
  };

  const handleDownloadPng = async () => {
    setExportingPng(true);
    try {
      const ok = await downloadCreativeTextPng(previewContainerRef.current, {
        filename: 'creative-text.png',
        scale: 2,
        background:
          backgroundStyle === 'light'
            ? '#ffffff'
            : backgroundStyle === 'dark'
              ? '#0b1120'
              : undefined,
      });
      if (ok) toast.success('PNG downloaded (2×)');
      else toast.error('PNG export failed in this browser');
    } finally {
      setExportingPng(false);
    }
  };

  return (
    <section className="flex min-w-0 flex-1 flex-col">
      <div className="flex flex-col gap-2.5 border-b border-[var(--hairline)] bg-card px-4 py-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="relative min-w-0 flex-1">
          <Type
            className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground"
            aria-hidden="true"
          />
          <FieldTextarea
            ref={inputRef}
            rows={text.includes('\n') ? 2 : 1}
            value={text}
            onChange={(event) => onTextChange(event.target.value)}
            placeholder="Type your headline… (Enter for multi-line)"
            aria-label="Headline text (supports multi-line)"
            className="min-h-[32px] pl-8 leading-snug"
          />
        </div>

        <Stack direction="row" flexWrap="wrap" alignItems="center" spacing={8}>
          <ToggleGroup
            type="single"
            size="sm"
            value={[backgroundStyle]}
            aria-label="Preview background"
            onValueChange={(next) => {
              const sel = next[0];
              if (sel) onBackgroundChange(sel as BackgroundStyle);
            }}
          >
            {BACKGROUNDS.map((bg) => (
              <ToggleGroupItem
                key={bg.id}
                value={bg.id}
                aria-label={bg.label}
                className="h-6 px-1.5"
              >
                <span
                  className={cn(
                    'block h-3.5 w-3.5 rounded-[4px] border border-black/20 dark:border-white/25',
                    BACKGROUND_CLASSES[bg.id]
                  )}
                  aria-hidden="true"
                />
              </ToggleGroupItem>
            ))}
          </ToggleGroup>

          <Button
            type="button"
            variant="outline"
            size="sm"
            className="h-8 w-8 p-0"
            aria-label={expanded ? 'Shrink preview' : 'Expand preview'}
            onClick={() => setExpanded((prev) => !prev)}
          >
            <ButtonIcon>
              {expanded ? (
                <Minimize2 aria-hidden="true" />
              ) : (
                <Maximize2 aria-hidden="true" />
              )}
            </ButtonIcon>
          </Button>
        </Stack>
      </div>

      <div
        role="presentation"
        onClick={() => inputRef.current?.focus()}
        className={cn(
          'relative flex flex-1 cursor-text items-center justify-center overflow-hidden p-5 transition-[min-height] duration-300 sm:p-8',
          BACKGROUND_CLASSES[backgroundStyle],
          expanded
            ? 'min-h-[420px] sm:min-h-[520px]'
            : 'min-h-[260px] sm:min-h-[300px]'
        )}
      >
        {backgroundStyle !== 'light' && backgroundStyle !== 'checker' && (
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.28)_100%)]"
            aria-hidden="true"
          />
        )}
        <div className="relative z-10 flex min-w-0 max-w-full justify-center px-1 sm:px-3">
          <CreativeText
            key={animationKey}
            ref={previewContainerRef}
            {...creativeProps}
            responsive
            maxWidth="100%"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2.5 border-t border-[var(--hairline)] bg-muted/30 px-4 py-2.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
          {meta.map((item, index) => (
            <React.Fragment key={`${item}-${index}`}>
              {index > 0 && <DotSeparator className="opacity-60" />}
              <Text
                size="xs"
                variant="secondary"
                className="font-mono text-[11px] text-muted-foreground"
              >
                {item}
              </Text>
            </React.Fragment>
          ))}
        </div>

        <Stack direction="row" flexWrap="wrap" alignItems="center" spacing={6} className="shrink-0">
          <Button
            type="button"
            variant="ghost"
            size="xs"
            onClick={handleCopySvg}
            className="gap-1"
          >
            <ButtonIcon>
              {svgCopied ? (
                <Check className="text-success" aria-hidden="true" />
              ) : (
                <Copy aria-hidden="true" />
              )}
            </ButtonIcon>
            <ButtonText>{svgCopied ? 'Copied' : 'Copy SVG'}</ButtonText>
          </Button>
          <Button
            type="button"
            variant="outline"
            size="xs"
            onClick={handleDownloadSvg}
            className="gap-1"
          >
            <ButtonIcon>
              <FileCode2 aria-hidden="true" />
            </ButtonIcon>
            <ButtonText>SVG</ButtonText>
          </Button>
          <Button
            type="button"
            variant="outline"
            size="xs"
            onClick={handleDownloadPng}
            isPending={exportingPng}
            isPendingText="Exporting…"
            className="gap-1"
          >
            {!exportingPng && (
              <ButtonIcon>
                <ImageIcon aria-hidden="true" />
              </ButtonIcon>
            )}
            <ButtonText>PNG</ButtonText>
            {!exportingPng && (
              <ButtonIcon>
                <Download className="opacity-60" aria-hidden="true" />
              </ButtonIcon>
            )}
          </Button>
        </Stack>
      </div>
    </section>
  );
};
