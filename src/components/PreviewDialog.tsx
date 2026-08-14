import { memo, useEffect, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { Check, Copy, X } from 'lucide-react';
import { Badge, Button } from 'kalki-ui';
import {
  CreativeText,
  type CreativeTextProps as LibraryCreativeTextProps,
} from 'react-creative-text';
import { SyntaxHighlighter } from './SyntaxHighLighter/SyntaxHighLighter';
import { presetExamples } from '@/constants/preset-examples';
import { cn } from '@/lib/utils';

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
    const [copied, setCopied] = useState(false);
    const creativeProps = example.props as unknown as LibraryCreativeTextProps;
    const fontLabel =
      typeof example.props.fontFamily === 'string'
        ? example.props.fontFamily
        : undefined;

    useEffect(() => {
      if (!open) setCopied(false);
    }, [open, example.title]);

    const handleCopy = async () => {
      try {
        await navigator.clipboard.writeText(example.code);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1600);
      } catch {
        // ignore
      }
    };

    return (
      <Dialog.Root
        open={open}
        onOpenChange={(next) => {
          if (!next) onClose();
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-[2px] data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
          <Dialog.Content
            className={cn(
              'fixed left-1/2 top-1/2 z-[101] flex max-h-[min(92dvh,880px)] w-[min(100%-1.5rem,42rem)] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-xl border border-border/60 bg-background text-foreground shadow-2xl outline-none',
              'dark:border-white/10 dark:bg-card dark:shadow-black/50',
              'data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95'
            )}
          >
            <div className="flex items-start justify-between gap-3 border-b border-border/60 px-4 py-3.5 dark:border-white/10 sm:px-5">
              <div className="min-w-0 space-y-1.5 pr-2">
                <Dialog.Title className="flex flex-wrap items-center gap-2 text-base font-semibold tracking-tight text-foreground sm:text-lg">
                  <span className="truncate">{example.title}</span>
                  <Badge
                    variant="secondary"
                    className="shrink-0 border-0 text-[11px] font-normal"
                  >
                    {example.category}
                  </Badge>
                </Dialog.Title>
                <Dialog.Description className="text-sm leading-snug text-muted-foreground">
                  {example.description}
                  {fontLabel ? (
                    <span className="mt-1 block font-mono text-xs text-muted-foreground/90">
                      {fontLabel}
                    </span>
                  ) : null}
                </Dialog.Description>
              </div>
              <Dialog.Close
                className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                aria-label="Close preview"
              >
                <X className="h-4 w-4" />
              </Dialog.Close>
            </div>

            <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-4 py-4 sm:px-5 sm:py-5">
              <div className="overflow-hidden rounded-lg bg-slate-950 ring-1 ring-inset ring-white/10">
                <div className="flex min-h-[200px] items-center justify-center bg-[radial-gradient(ellipse_at_top,_#1e293b_0%,_#020617_68%)] px-4 py-8 sm:min-h-[240px] sm:px-8">
                  <div className="w-full max-w-full">
                    <CreativeText
                      {...creativeProps}
                      responsive
                      maxWidth="100%"
                    >
                      {example.props.text}
                    </CreativeText>
                  </div>
                </div>
              </div>

              <div className="overflow-hidden rounded-lg border border-border/50 bg-muted/40 dark:border-white/10 dark:bg-muted/20">
                <div className="flex items-center justify-between border-b border-border/50 px-3 py-2 dark:border-white/10">
                  <span className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                    Code
                  </span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-muted-foreground transition-colors hover:bg-background hover:text-foreground dark:hover:bg-white/5"
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>
                <div className="max-h-[200px] overflow-auto p-2 sm:max-h-[240px]">
                  <SyntaxHighlighter language="tsx" code={example.code} />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 border-t border-border/60 bg-muted/30 px-4 py-3 dark:border-white/10 dark:bg-muted/10 sm:px-5">
              <Button type="button" variant="outline" onClick={onClose}>
                Close
              </Button>
              <Button
                type="button"
                variant="primary"
                className="gap-1.5"
                onClick={handleCopy}
              >
                {copied ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
                {copied ? 'Copied' : 'Copy code'}
              </Button>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    );
  }
);

PreviewDialog.displayName = 'PreviewDialog';
