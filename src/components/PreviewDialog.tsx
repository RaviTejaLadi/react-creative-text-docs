import { memo } from 'react';
import {
  Badge,
  Modal,
  ModalBody,
  ModalHeader,
  ModalTitle,
} from 'kalki-ui';
import CreativeText, {
  CreativeTextProps as LibraryCreativeTextProps,
} from '@/components/CreativeText';
import { SyntaxHighlighter } from './SyntaxHighLighter/SyntaxHighLighter';
import { presetExamples } from '@/constants/preset-examples';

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
    const creativeProps = example.props as unknown as LibraryCreativeTextProps;

    return (
      <Modal open={open} onClose={onClose} size="lg" className="max-h-[90dvh]">
        <ModalHeader closeButton onClose={onClose}>
          <ModalTitle className="flex flex-wrap items-center gap-2">
            <span>{example.title}</span>
            <Badge variant="secondary" className="text-xs font-normal">
              {example.category}
            </Badge>
          </ModalTitle>
        </ModalHeader>
        <ModalBody className="overflow-y-auto">
          <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
            {example.description}
          </p>
          <div className="flex flex-col gap-6">
            <div className="space-y-2">
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Live preview
              </p>
              <div className="bg-dot-grid flex min-h-[160px] w-full items-center justify-center overflow-hidden rounded-md border bg-background/80 p-4 sm:min-h-[200px] sm:p-6">
                <div className="w-full text-center">
                  <CreativeText {...creativeProps}>
                    {example.props.text}
                  </CreativeText>
                </div>
              </div>
            </div>
            <div className="max-h-[200px] overflow-auto rounded-lg border bg-muted/60 p-2">
              <SyntaxHighlighter language="tsx" code={example.code} />
            </div>
          </div>
        </ModalBody>
      </Modal>
    );
  }
);

PreviewDialog.displayName = 'PreviewDialog';
