import React from 'react';
import { useCreativeTextPlayground } from '../useCreativeTextPlayground';
import { STYLE_PRESETS } from '../playground-types';
import { PlaygroundHeader } from './PlaygroundHeader';
import { StylePresetsSection } from './StylePresetsSection';
import { PlaygroundControlTabs } from './PlaygroundControlTabs';
import { PlaygroundLivePreview } from './PlaygroundLivePreview';
import { PlaygroundCodePanel } from './PlaygroundCodePanel';

const EnhancedInteractiveDemo: React.FC = () => {
  const p = useCreativeTextPlayground();

  return (
    <div className="relative mt-10 min-w-0 overflow-hidden rounded-2xl bg-card/70 ring-1 ring-border/30">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <div className="absolute -right-20 -top-24 h-60 w-60 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-info/10 blur-3xl" />
      </div>

      <div className="relative min-w-0 px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
        <PlaygroundHeader onReset={p.resetAll} onRandomize={p.randomizeText} />

        <div className="mt-6 min-w-0 space-y-4 sm:mt-8">
          <StylePresetsSection
            presets={STYLE_PRESETS}
            activeName={p.activePresetName}
            onApply={p.applyPreset}
          />

          <PlaygroundLivePreview
            text={p.text}
            onTextChange={p.setText}
            playgroundProps={p.playgroundProps}
            backgroundStyle={p.backgroundStyle}
            onBackgroundChange={p.setBackgroundStyle}
          />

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

          <PlaygroundCodePanel playgroundProps={p.playgroundProps} />
        </div>
      </div>
    </div>
  );
};

export default EnhancedInteractiveDemo;
