import React from 'react';
import { Copy, Download } from 'lucide-react';
import { Button, Card, CardContent, CardHeader, CardTitle } from 'kalki-ui';
import { toast } from 'kalki-ui-toast';
import type { PlaygroundTextProps } from '../playground-types';
import { buildApproximateCss, buildReactSnippet } from '../playground-export';

interface PlaygroundExportSectionProps {
  playgroundProps: PlaygroundTextProps;
}

export const PlaygroundExportSection: React.FC<PlaygroundExportSectionProps> = ({
  playgroundProps,
}) => {
  const copy = async (text: string, message: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success(message);
    } catch {
      toast.error('Clipboard unavailable in this context');
    }
  };

  return (
    <Card className="border-border/45 bg-card/90 shadow-none">
      <CardHeader className="border-b border-border/35 pb-3">
        <CardTitle className="flex items-center gap-2 text-lg font-semibold">
          <Download className="h-5 w-5 text-primary" aria-hidden />
          Export &amp; share
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Copy code for your app, or grab a rough CSS equivalent for plain HTML.
        </p>
      </CardHeader>
      <CardContent className="flex flex-col gap-2 pt-5 sm:flex-row sm:flex-wrap sm:gap-3">
        <Button
          type="button"
          variant="outline"
          className="w-full gap-2 sm:w-auto"
          onClick={() =>
            copy(buildApproximateCss(playgroundProps), 'CSS copied')
          }
        >
          <Copy className="h-4 w-4" aria-hidden />
          Copy CSS
        </Button>
        <Button
          type="button"
          variant="outline"
          className="w-full gap-2 sm:w-auto"
          onClick={() =>
            copy(buildReactSnippet(playgroundProps), 'React snippet copied')
          }
        >
          <Copy className="h-4 w-4" aria-hidden />
          Copy React props
        </Button>
        <Button
          type="button"
          variant="secondary"
          className="w-full gap-2 sm:w-auto"
          onClick={() =>
            toast.info(
              'PNG export needs a canvas capture step — use your design tool or browser screenshot for now.'
            )
          }
        >
          <Download className="h-4 w-4" aria-hidden />
          Export PNG
        </Button>
      </CardContent>
    </Card>
  );
};
