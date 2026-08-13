import React from 'react';
import { useCreativeTextPlayground } from '../useCreativeTextPlayground';
import { STYLE_PRESETS } from '../playground-types';
import { PlaygroundHeader } from './PlaygroundHeader';
import { StylePresetsSection } from './StylePresetsSection';
import { PlaygroundControlTabs } from './PlaygroundControlTabs';
import { PlaygroundLivePreview } from './PlaygroundLivePreview';
import { PlaygroundExportSection } from './PlaygroundExportSection';

const EnhancedInteractiveDemo: React.FC = () => {
  const p = useCreativeTextPlayground();

  return (
    <div className="relative mt-10 min-w-0 overflow-hidden rounded-2xl bg-card/70 shadow-[0_30px_90px_-55px_hsl(var(--foreground)/0.85)] ring-1 ring-border/30">
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl"
        aria-hidden
      >
        <div className="absolute -right-20 -top-24 h-60 w-60 rounded-full bg-primary/12 blur-3xl" />
        <div className="absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-info/12 blur-3xl" />
      </div>

      <div className="relative mx-auto min-w-0 px-4 py-6 sm:px-7 sm:py-9 lg:px-10 lg:py-11">
        <PlaygroundHeader onReset={p.resetAll} onRandomize={p.randomizeText} />

        <StylePresetsSection
          presets={STYLE_PRESETS}
          activeName={p.activePresetName}
          onApply={p.applyPreset}
        />

        <div className="grid min-w-0 items-start gap-6 lg:grid-cols-5 lg:gap-7">
          <div className="flex min-w-0 flex-col gap-6 lg:col-span-2">
            <PlaygroundControlTabs
              fontFamily={p.fontFamily}
              setFontFamily={p.setFontFamily}
              fontSize={p.fontSize}
              setFontSize={p.setFontSize}
              textTransform={p.textTransform}
              setTextTransform={p.setTextTransform}
              letterSpacing={p.letterSpacing}
              setLetterSpacing={p.setLetterSpacing}
              lineHeight={p.lineHeight}
              setLineHeight={p.setLineHeight}
              color={p.color}
              setColor={p.setColor}
              gradient={p.gradient}
              setGradient={p.setGradient}
              opacity={p.opacity}
              setOpacity={p.setOpacity}
              strokeWidth={p.strokeWidth}
              setStrokeWidth={p.setStrokeWidth}
              strokeColor={p.strokeColor}
              setStrokeColor={p.setStrokeColor}
              shadow={p.shadow}
              setShadow={p.setShadow}
              rotation={p.rotation}
              setRotation={p.setRotation}
              skew={p.skew}
              setSkew={p.setSkew}
            />
          </div>

          <div className="min-w-0 lg:sticky lg:top-20 lg:col-span-3 lg:self-start">
            <PlaygroundLivePreview
              text={p.text}
              onTextChange={p.setText}
              playgroundProps={p.playgroundProps}
              backgroundStyle={p.backgroundStyle}
              onBackgroundChange={p.setBackgroundStyle}
            />
          </div>
        </div>

        <div className="mt-10">
          <PlaygroundExportSection playgroundProps={p.playgroundProps} />
        </div>
      </div>
    </div>
  );
};

export default EnhancedInteractiveDemo;
