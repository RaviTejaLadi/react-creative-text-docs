import React, { useMemo, useState } from 'react';
import { Check, ChevronDown, Copy } from 'lucide-react';
import { toast } from 'kalki-ui-toast';
import { Button } from '@/components/ui/button';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { SyntaxHighlighter } from '@/components/SyntaxHighLighter/SyntaxHighLighter';
import { cn } from '@/lib/utils';
import type { PlaygroundTextProps } from '../playground-types';
import { buildApproximateCss, buildReactSnippet } from '../playground-export';

type CodeLanguage = 'react' | 'css';

interface PlaygroundCodePanelProps {
  playgroundProps: PlaygroundTextProps;
}

export const PlaygroundCodePanel: React.FC<PlaygroundCodePanelProps> = ({
  playgroundProps,
}) => {
  const [language, setLanguage] = useState<CodeLanguage>('react');
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const code = useMemo(
    () =>
      language === 'react'
        ? buildReactSnippet(playgroundProps)
        : buildApproximateCss(playgroundProps),
    [language, playgroundProps]
  );

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      toast.success(language === 'react' ? 'React code copied' : 'CSS copied');
      setTimeout(() => setCopied(false), 1600);
    } catch {
      toast.error('Clipboard unavailable in this context');
    }
  };

  return (
    <section className="min-w-0 overflow-hidden rounded-xl border border-border/45 bg-card/60">
      <div className="flex flex-col gap-3 p-3 sm:flex-row sm:items-center sm:justify-between sm:px-4">
        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-foreground">
            Generated code
          </h3>
          <p className="text-xs text-muted-foreground">
            Always in sync with the preview above
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <ToggleGroup
            type="single"
            value={language}
            aria-label="Code language"
            onValueChange={(next) => {
              if (next) setLanguage(next as CodeLanguage);
            }}
            className="w-auto border border-border/45"
          >
            <ToggleGroupItem value="react" className="px-3">
              React
            </ToggleGroupItem>
            <ToggleGroupItem value="css" className="px-3">
              CSS
            </ToggleGroupItem>
          </ToggleGroup>

          <Button type="button" variant="outline" size="sm" onClick={copy}>
            {copied ? <Check aria-hidden /> : <Copy aria-hidden />}
            {copied ? 'Copied' : 'Copy'}
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            aria-expanded={open}
            onClick={() => setOpen((prev) => !prev)}
          >
            {open ? 'Hide' : 'Show'} code
            <ChevronDown
              className={cn('transition-transform', open && 'rotate-180')}
              aria-hidden
            />
          </Button>
        </div>
      </div>

      {open && (
        <div className="min-w-0 border-t border-border/40 p-3 sm:p-4">
          <SyntaxHighlighter
            language={language === 'react' ? 'tsx' : 'css'}
            code={code}
          />
        </div>
      )}
    </section>
  );
};
