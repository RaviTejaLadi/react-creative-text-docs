import React, { useMemo, useState } from 'react';
import { Check, ChevronDown, Code2, Copy } from 'lucide-react';
import {
  Box,
  Button,
  ButtonIcon,
  ButtonText,
  Heading,
  Stack,
  Text,
  ToggleGroup,
  ToggleGroupItem,
} from 'kalki-ui';
import { toast } from 'kalki-ui-toast';
import {
  copyCreativeTextSvg,
  serializeSvg,
  serializeSvgWithFonts,
} from 'react-creative-text';
import { SyntaxHighlighter } from '@/components/SyntaxHighLighter/SyntaxHighLighter';
import { cn } from '@/lib/utils';
import type { PlaygroundTextProps } from '../playground-types';
import { buildApproximateCss, buildReactSnippet } from '../playground-export';

type CodeLanguage = 'react' | 'css' | 'svg';

interface PlaygroundCodePanelProps {
  playgroundProps: PlaygroundTextProps;
  previewContainerRef: React.RefObject<HTMLDivElement>;
}

const formatSvgPreview = (markup: string): string =>
  markup.replace(/></g, '>\n<');

export const PlaygroundCodePanel: React.FC<PlaygroundCodePanelProps> = ({
  playgroundProps,
  previewContainerRef,
}) => {
  const [language, setLanguage] = useState<CodeLanguage>('react');
  const [open, setOpen] = useState(true);
  const [copied, setCopied] = useState(false);

  const code = useMemo(() => {
    if (language === 'react') return buildReactSnippet(playgroundProps);
    if (language === 'css') return buildApproximateCss(playgroundProps);
    const raw = serializeSvg(previewContainerRef.current);
    return raw ? formatSvgPreview(raw) : '<!-- Preview rendering -->';
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language, playgroundProps, open, previewContainerRef]);

  const copy = async () => {
    try {
      if (language === 'svg') {
        const ok = await copyCreativeTextSvg(previewContainerRef.current);
        if (!ok) {
          toast.error('Clipboard unavailable');
          return;
        }
        setCopied(true);
        toast.success('Self-contained SVG copied (font embedded)');
        window.setTimeout(() => setCopied(false), 1600);
        return;
      }
      await navigator.clipboard.writeText(code);
      setCopied(true);
      toast.success(
        language === 'react' ? 'React snippet copied' : 'CSS copied'
      );
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      toast.error('Clipboard unavailable');
    }
  };

  return (
    <section className="min-w-0 bg-card">
      <div className="flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <Stack direction="row" alignItems="center" spacing={10} className="min-w-0">
          <Box
            display="flex"
            alignItems="center"
            justifyContent="center"
            rounded
            className="h-8 w-8 shrink-0 bg-primary-soft text-primary"
          >
            <Code2 className="h-4 w-4" aria-hidden="true" />
          </Box>
          <div className="min-w-0">
            <Heading as="h6" className="text-sm font-semibold text-foreground">
              Generated code
            </Heading>
            <Text
              size="xs"
              variant="secondary"
              className="text-xs text-muted-foreground"
            >
              {language === 'svg'
                ? 'Compact preview — Copy / Download embeds the Google Font automatically'
                : 'Clean, minimal snippet synced live with the canvas'}
            </Text>
          </div>
        </Stack>

        <Stack direction="row" flexWrap="wrap" alignItems="center" spacing={8}>
          <ToggleGroup
            type="single"
            size="sm"
            value={[language]}
            aria-label="Output format"
            onValueChange={(next) => {
              const selected = next[0];
              if (selected) setLanguage(selected as CodeLanguage);
            }}
          >
            <ToggleGroupItem value="react" className="text-xs">
              React
            </ToggleGroupItem>
            <ToggleGroupItem value="css" className="text-xs">
              CSS
            </ToggleGroupItem>
            <ToggleGroupItem value="svg" className="text-xs">
              SVG
            </ToggleGroupItem>
          </ToggleGroup>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={copy}
            className="gap-1.5"
          >
            <ButtonIcon>
              {copied ? (
                <Check aria-hidden="true" />
              ) : (
                <Copy aria-hidden="true" />
              )}
            </ButtonIcon>
            <ButtonText>{copied ? 'Copied' : 'Copy'}</ButtonText>
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            aria-expanded={open}
            onClick={() => setOpen((prev) => !prev)}
            className="gap-1"
          >
            <ButtonText>{open ? 'Hide' : 'Show'}</ButtonText>
            <ButtonIcon>
              <ChevronDown
                className={cn(
                  'transition-transform duration-200',
                  open && 'rotate-180'
                )}
                aria-hidden="true"
              />
            </ButtonIcon>
          </Button>
        </Stack>
      </div>

      {open && (
        <div className="min-w-0 border-t border-[var(--hairline)] p-3 sm:p-4">
          <SyntaxHighlighter
            language={
              language === 'react' ? 'tsx' : language === 'css' ? 'css' : 'html'
            }
            title={
              language === 'react'
                ? 'CreativeText.tsx'
                : language === 'css'
                  ? 'styles.css'
                  : 'output.svg'
            }
            code={code}
            getCopyText={
              language === 'svg'
                ? () => serializeSvgWithFonts(previewContainerRef.current)
                : undefined
            }
          />
        </div>
      )}
    </section>
  );
};
