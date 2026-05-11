import React from 'react';
import { useCreativeTextPlayground } from '../useCreativeTextPlayground';
import { STYLE_PRESETS } from '../playground-types';
import { PlaygroundHeader } from './PlaygroundHeader';
import { StylePresetsSection } from './StylePresetsSection';
import { PlaygroundTextCard } from './PlaygroundTextCard';
import { PlaygroundControlTabs } from './PlaygroundControlTabs';
import { PlaygroundLivePreview } from './PlaygroundLivePreview';
import { PlaygroundExportSection } from './PlaygroundExportSection';

const EnhancedInteractiveDemo: React.FC = () => {
  const p = useCreativeTextPlayground();

  return (
    <div className="relative min-h-screen overflow-hidden mt-10 rounded-2xl border border-border/50 bg-gradient-to-b from-background via-background to-muted/30 shadow-inner">
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/15 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-accent/20 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <PlaygroundHeader onReset={p.resetAll} onRandomize={p.randomizeText} />

        <StylePresetsSection
          presets={STYLE_PRESETS}
          onApply={p.applyPreset}
        />

        <div className="grid gap-8 lg:grid-cols-5 lg:gap-10">
          <div className="flex flex-col gap-6 lg:col-span-2">
            <PlaygroundTextCard value={p.text} onChange={p.setText} />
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

          <div className="lg:col-span-3">
            <PlaygroundLivePreview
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
