import React, { useCallback, useMemo, useState } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { createTheme } from '@uiw/codemirror-themes';
import { tags as t } from '@lezer/highlight';
import { javascript } from '@codemirror/lang-javascript';
import { html } from '@codemirror/lang-html';
import { css } from '@codemirror/lang-css';
import { Check, Copy, Terminal } from 'lucide-react';
import { Badge, Box, Button, ButtonIcon, ButtonText, Stack, Text } from 'kalki-ui';
import { toast } from 'kalki-ui-toast';
import { useTheme } from '@/components/theme-provider';
import { cn } from '@/lib/utils';

const xcodeLightTheme = createTheme({
  theme: 'light',
  settings: {
    background: 'transparent',
    foreground: '#1d1d1f',
    caret: 'transparent',
    selection: 'rgba(0, 113, 227, 0.16)',
    lineHighlight: 'transparent',
    gutterBackground: 'transparent',
    gutterForeground: '#8e8e93',
    fontFamily: 'SF Mono, IBM Plex Mono, ui-monospace, monospace',
    fontSize: '12.5px',
  },
  styles: [
    {
      tag: [t.comment, t.lineComment, t.blockComment],
      color: '#6c7986',
      fontStyle: 'italic',
    },
    {
      tag: [t.keyword, t.controlKeyword, t.moduleKeyword, t.operatorKeyword],
      color: '#9b2393',
      fontWeight: '500',
    },
    { tag: [t.string, t.special(t.string)], color: '#c41a16' },
    { tag: [t.number, t.bool, t.null], color: '#1c00cf' },
    { tag: [t.typeName, t.className, t.tagName], color: '#0f68a0' },
    { tag: [t.attributeName, t.propertyName], color: '#836c28' },
    {
      tag: [t.function(t.variableName), t.definition(t.variableName)],
      color: '#326d74',
    },
    { tag: [t.punctuation, t.bracket, t.angleBracket], color: '#3a3a3c' },
  ],
});

const macDarkTheme = createTheme({
  theme: 'dark',
  settings: {
    background: 'transparent',
    foreground: '#e5e5ea',
    caret: 'transparent',
    selection: 'rgba(10, 132, 255, 0.32)',
    lineHighlight: 'transparent',
    gutterBackground: 'transparent',
    gutterForeground: '#636366',
    fontFamily: 'SF Mono, IBM Plex Mono, ui-monospace, monospace',
    fontSize: '12.5px',
  },
  styles: [
    {
      tag: [t.comment, t.lineComment, t.blockComment],
      color: '#7f8c98',
      fontStyle: 'italic',
    },
    {
      tag: [t.keyword, t.controlKeyword, t.moduleKeyword, t.operatorKeyword],
      color: '#fc5fa3',
      fontWeight: '500',
    },
    { tag: [t.string, t.special(t.string)], color: '#fc6a5d' },
    { tag: [t.number, t.bool, t.null], color: '#d0bf69' },
    { tag: [t.typeName, t.className, t.tagName], color: '#5dd8ff' },
    { tag: [t.attributeName, t.propertyName], color: '#a167e6' },
    {
      tag: [t.function(t.variableName), t.definition(t.variableName)],
      color: '#67b7a4',
    },
    { tag: [t.punctuation, t.bracket, t.angleBracket], color: '#a1a1a6' },
  ],
});

interface SyntaxHighlighterProps {
  code: string;
  language?: string;
  lineNumbers?: boolean;
  title?: string;
  className?: string;
  getCopyText?: () => Promise<string> | string;
}

export const SyntaxHighlighter: React.FC<SyntaxHighlighterProps> = ({
  code,
  language = 'tsx',
  lineNumbers = false,
  title,
  className,
  getCopyText,
}) => {
  const { resolvedTheme } = useTheme();
  const [isCopied, setIsCopied] = useState(false);

  const extensions = useMemo(() => {
    switch (language) {
      case 'typescript':
      case 'ts':
        return [javascript({ typescript: true })];
      case 'tsx':
      case 'jsx':
        return [javascript({ jsx: true, typescript: language === 'tsx' })];
      case 'html':
        return [html()];
      case 'css':
        return [css()];
      default:
        return [javascript()];
    }
  }, [language]);

  const handleCopy = useCallback(async () => {
    if (!code && !getCopyText) return;
    try {
      const textToCopy = getCopyText ? await getCopyText() : code.trim();
      await navigator.clipboard.writeText(textToCopy);
      setIsCopied(true);
      toast.success(
        getCopyText ? 'Copied (font embedded)' : 'Copied to clipboard'
      );
      window.setTimeout(() => setIsCopied(false), 1800);
    } catch {
      toast.error('Clipboard unavailable');
      setIsCopied(false);
    }
  }, [code, getCopyText]);

  const trimmed = code.trim();

  return (
    <Box
      outlined
      rounded
      shadow="xs"
      className={cn(
        'group relative min-w-0 overflow-hidden bg-[#f7f7fa] text-foreground dark:bg-[#16171c]',
        className
      )}
    >
      <div className="flex h-9 items-center justify-between gap-2 border-b border-[var(--hairline)] bg-black/[0.025] px-3 dark:bg-white/[0.03]">
        <Stack direction="row" alignItems="center" spacing={8} className="min-w-0">
          {language === 'bash' ? (
            <Terminal
              className="h-3.5 w-3.5 shrink-0 text-muted-foreground"
              aria-hidden="true"
            />
          ) : (
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="mac-traffic-dot mac-traffic-inactive mac-traffic-red h-2.5 w-2.5" />
              <span className="mac-traffic-dot mac-traffic-inactive mac-traffic-yellow h-2.5 w-2.5" />
              <span className="mac-traffic-dot mac-traffic-inactive mac-traffic-green h-2.5 w-2.5" />
            </div>
          )}
          <Text
            size="xs"
            variant="secondary"
            className="truncate font-mono text-[11px] font-medium text-muted-foreground"
          >
            {title || language.toUpperCase()}
          </Text>
        </Stack>

        <Stack direction="row" alignItems="center" spacing={6} className="shrink-0">
          <Badge variant="secondary" size="sm" className="hidden font-mono text-[9.5px] uppercase sm:inline-flex">
            {language}
          </Badge>
          <Button
            type="button"
            onClick={handleCopy}
            variant="ghost"
            size="xs"
            className="h-6 gap-1 px-2 text-[11px] text-muted-foreground hover:text-foreground"
            aria-label={isCopied ? 'Copied!' : 'Copy code'}
          >
            <ButtonIcon>
              {isCopied ? (
                <Check className="h-3 w-3 text-success" aria-hidden="true" />
              ) : (
                <Copy className="h-3 w-3" aria-hidden="true" />
              )}
            </ButtonIcon>
            <ButtonText>{isCopied ? 'Copied' : 'Copy'}</ButtonText>
          </Button>
        </Stack>
      </div>

      <div className="overflow-x-auto px-1.5 py-2.5 sm:px-2.5">
        <CodeMirror
          value={trimmed}
          height="auto"
          editable={false}
          theme={resolvedTheme === 'dark' ? macDarkTheme : xcodeLightTheme}
          extensions={extensions}
          basicSetup={{
            lineNumbers,
            foldGutter: false,
            highlightActiveLineGutter: false,
            highlightActiveLine: false,
            tabSize: 2,
          }}
          className="min-w-0 text-[12.5px]"
        />
      </div>
    </Box>
  );
};
