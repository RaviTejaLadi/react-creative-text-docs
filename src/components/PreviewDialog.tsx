import { memo } from 'react';
import {
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Badge } from './ui/badge';
import CreativeText, {
  CreativeTextProps as LibraryCreativeTextProps,
} from '@/components/CreativeText';
import { SyntaxHighlighter } from './SyntaxHighLighter/SyntaxHighLighter';
import { presetExamples } from '@/constants/preset-examples';

export const PreviewDialog = memo(
  ({ example }: { example: (typeof presetExamples)[0] }) => {
    const creativeProps = example.props as unknown as LibraryCreativeTextProps;

    return (
      <DialogContent className="flex h-[30rem] w-full flex-col gap-0 overflow-y-auto">
        <DialogHeader className="pb-4">
          <DialogTitle className="flex flex-wrap items-center gap-2">
            <span>{example.title}</span>
            <Badge variant="secondary" className="text-xs font-normal">
              {example.category}
            </Badge>
          </DialogTitle>
          {/* FIX 2: description was sometimes truncated — allow it to wrap */}
          <DialogDescription className="text-sm leading-relaxed">
            {example.description}
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-6">
          {/* ── Live preview ── */}
          <div className="space-y-2">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Live preview
            </p>
            <div className="bg-dot-grid flex min-h-[200px] w-full items-center justify-center overflow-hidden rounded-lg border bg-background/80 p-6">
              <div className="w-full text-center">
                <CreativeText {...creativeProps}>
                  {example.props.text}
                </CreativeText>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="max-h-[200px] overflow-auto rounded-lg border bg-muted/60 p-2 md:max-h-[unset] md:min-h-[200px]">
              <SyntaxHighlighter
                language="tsx"
                copy
                code={example.code}
              />
            </div>
          </div>
        </div>
      </DialogContent>
    );
  }
);

PreviewDialog.displayName = 'PreviewDialog';
