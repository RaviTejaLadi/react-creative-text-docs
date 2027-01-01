import { memo, useEffect, useRef, useState } from 'react';
import { Check, Copy, Download, FileCode2 } from 'lucide-react';
import {
  Badge,
  Box,
  Button,
  ButtonIcon,
  ButtonText,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
  ModalTitle,
  Stack,
  Text,
  ToggleGroup,
  ToggleGroupItem,
} from 'kalki-ui';
import { toast } from 'kalki-ui-toast';
import {
  CreativeText,
  copyCreativeTextSvg,
  downloadCreativeTextSvg,
  type CreativeTextProps as LibraryCreativeTextProps,
} from 'react-creative-text';
import { SyntaxHighlighter } from './SyntaxHighLighter/SyntaxHighLighter';
import { presetExamples } from '@/constants/preset-examples';
import { cn } from '@/lib/utils';

type StageBg = 'dark' | 'light' | 'aurora' | 'sunset';

const STAGE_BG_CLASSES: Record<StageBg, string> = {
  dark: 'stage-bg-dark',
  light: 'stage-bg-light',
  aurora: 'stage-bg-aurora',
  sunset: 'stage-bg-sunset',
};

const STAGE_OPTIONS: Array<{ id: StageBg; label: string }> = [
  { id: 'dark', label: 'Studio' },
  { id: 'light', label: 'Paper' },
  { id: 'aurora', label: 'Aurora' },
  { id: 'sunset', label: 'Sunset' },
];

export const PreviewDialog = memo(
  ({
    example,
    open,
    onClose,
  }: {
    example: (typeof presetExamples)[0];
    open: boolean;
    onClose: () => void;
  }) => {
    const previewRef = useRef<HTMLDivElement>(null);
    const [copied, setCopied] = useState(false);
    const [svgCopied, setSvgCopied] = useState(false);
    const [stageBg, setStageBg] = useState<StageBg>('dark');

    const creativeProps = example.props as unknown as LibraryCreativeTextProps;
    const fontLabel =
      typeof example.props.fontFamily === 'string'
        ? example.props.fontFamily
        : undefined;

    useEffect(() => {
      if (!open) {
        setCopied(false);
        setSvgCopied(false);
      }
    }, [open, example.title]);

    const handleCopyCode = async () => {
      try {
        await navigator.clipboard.writeText(example.code);
        setCopied(true);
        toast.success('React snippet copied');
        window.setTimeout(() => setCopied(false), 1600);
      } catch {
        toast.error('Clipboard unavailable');
      }
    };

    const handleCopySvg = async () => {
      const ok = await copyCreativeTextSvg(previewRef.current);
      if (ok) {
        setSvgCopied(true);
        toast.success('SVG markup copied');
        window.setTimeout(() => setSvgCopied(false), 1600);
      } else {
        toast.error('Unable to copy SVG');
      }
    };

    const handleDownloadSvg = async () => {
      const slug = example.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
      const ok = await downloadCreativeTextSvg(
        previewRef.current,
        `${slug || 'creative-text'}.svg`
      );
      if (ok) {
        toast.success('SVG downloaded (font embedded)');
      } else {
        toast.error('Unable to download SVG');
      }
    };

    return (
      <Modal open={open} onClose={onClose} size="xl">
        <ModalHeader closeButton>
          <div className="min-w-0 space-y-1 pr-2">
            <ModalTitle className="flex flex-wrap items-center gap-2">
              <span className="truncate">{example.title}</span>
              <Badge variant="primary" pill size="sm">
                {example.category}
              </Badge>
            </ModalTitle>
            <Text size="xs" variant="secondary" className="text-muted-foreground sm:text-sm">
              {example.description}
              {fontLabel ? (
                <span className="ml-2 font-mono text-xs text-foreground/75">
                  ({fontLabel})
                </span>
              ) : null}
            </Text>
          </div>
        </ModalHeader>

        <ModalBody className="space-y-4">
          <Box outlined rounded className="overflow-hidden">
            <div className="flex items-center justify-between gap-2 border-b border-[var(--hairline)] bg-muted/40 px-3 py-2">
              <Text
                size="xs"
                variant="secondary"
                className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground"
              >
                Live Preview
              </Text>
              <ToggleGroup
                type="single"
                size="sm"
                value={[stageBg]}
                aria-label="Preview backdrop"
                onValueChange={(next) => {
                  const sel = next[0];
                  if (sel) setStageBg(sel as StageBg);
                }}
              >
                {STAGE_OPTIONS.map((opt) => (
                  <ToggleGroupItem
                    key={opt.id}
                    value={opt.id}
                    aria-label={opt.label}
                    className="h-6 px-1.5"
                  >
                    <span
                      className={cn(
                        'block h-3.5 w-3.5 rounded-[4px] border border-black/20 dark:border-white/25',
                        STAGE_BG_CLASSES[opt.id]
                      )}
                      aria-hidden="true"
                    />
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </div>

            <div
              className={cn(
                'flex min-h-[210px] items-center justify-center px-4 py-8 transition-colors sm:min-h-[260px] sm:px-8',
                STAGE_BG_CLASSES[stageBg]
              )}
            >
              <div className="w-full max-w-full">
                <CreativeText
                  ref={previewRef}
                  {...creativeProps}
                  responsive
                  maxWidth="100%"
                >
                  {example.props.text}
                </CreativeText>
              </div>
            </div>
          </Box>

          <SyntaxHighlighter language="tsx" title="Usage" code={example.code} />
        </ModalBody>

        <ModalFooter className="flex flex-wrap items-center justify-between gap-2">
          <Stack direction="row" flexWrap="wrap" alignItems="center" spacing={8}>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleCopySvg}
              className="gap-1.5"
            >
              <ButtonIcon>
                {svgCopied ? (
                  <Check aria-hidden="true" />
                ) : (
                  <FileCode2 aria-hidden="true" />
                )}
              </ButtonIcon>
              <ButtonText>{svgCopied ? 'SVG Copied' : 'Copy SVG'}</ButtonText>
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleDownloadSvg}
              className="gap-1.5"
            >
              <ButtonIcon>
                <Download aria-hidden="true" />
              </ButtonIcon>
              <ButtonText>Download SVG</ButtonText>
            </Button>
          </Stack>

          <Stack direction="row" alignItems="center" spacing={8}>
            <Button type="button" variant="ghost" size="sm" onClick={onClose}>
              Close
            </Button>
            <Button
              type="button"
              variant="primary"
              size="sm"
              className="gap-1.5"
              onClick={handleCopyCode}
            >
              <ButtonIcon>
                {copied ? (
                  <Check aria-hidden="true" />
                ) : (
                  <Copy aria-hidden="true" />
                )}
              </ButtonIcon>
              <ButtonText>{copied ? 'Copied' : 'Copy React Code'}</ButtonText>
            </Button>
          </Stack>
        </ModalFooter>
      </Modal>
    );
  }
);

PreviewDialog.displayName = 'PreviewDialog';
