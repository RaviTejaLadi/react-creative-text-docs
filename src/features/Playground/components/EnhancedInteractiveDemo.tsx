import React, { useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { RotateCcw, Shuffle } from 'lucide-react';
import { Badge, Box, Button, ButtonIcon, ButtonText, Stack, Text } from 'kalki-ui';
import { REAL_WORLD_EXAMPLES } from '@/constants/real-world-examples';
import { useCreativeTextPlayground } from '../useCreativeTextPlayground';
import { STYLE_PRESETS } from '../playground-types';
import { StylePresetsSection } from './StylePresetsSection';
import { PlaygroundControlTabs } from './PlaygroundControlTabs';
import { PlaygroundLivePreview } from './PlaygroundLivePreview';
import { PlaygroundCodePanel } from './PlaygroundCodePanel';

const EnhancedInteractiveDemo: React.FC = () => {
  const p = useCreativeTextPlayground();
  const { applyPreset, setBackgroundStyle } = p;
  const previewContainerRef = useRef<HTMLDivElement>(null);
  const [searchParams] = useSearchParams();
  const appliedExampleRef = useRef<string | null>(null);

  useEffect(() => {
    const exampleId = searchParams.get('example');
    if (!exampleId || appliedExampleRef.current === exampleId) return;
    const found = REAL_WORLD_EXAMPLES.find((ex) => ex.id === exampleId);
    if (!found) return;

    appliedExampleRef.current = exampleId;
    const ep = found.props;
    const grad = ep.gradient;
    applyPreset({
      name: found.title,
      tag: found.category,
      props: {
        children: found.text,
        fontFamily: ep.fontFamily ?? 'Poppins',
        fontSize: typeof ep.fontSize === 'number' ? ep.fontSize : 64,
        fontWeight: typeof ep.fontWeight === 'number' ? ep.fontWeight : 400,
        fontStyle: ep.fontStyle ?? 'normal',
        textAlign: ep.textAlign ?? 'center',
        textDecoration: ep.textDecoration ?? 'none',
        textTransform: ep.textTransform ?? 'none',
        color: ep.color ?? '#ffffff',
        gradient: grad
          ? {
              colors: grad.colors,
              type: grad.type ?? 'linear',
              direction: grad.direction ?? 'horizontal',
              angle: grad.angle,
              animated: Boolean(grad.animated),
            }
          : null,
        strokeWidth: ep.strokeWidth ?? 0,
        strokeColor: ep.strokeColor ?? '#000000',
        shadow:
          ep.shadow === false || ep.shadow === undefined
            ? false
            : ep.shadow === true
              ? {
                  offsetX: 2,
                  offsetY: 2,
                  blur: 4,
                  color: '#000000',
                  opacity: 0.6,
                }
              : Array.isArray(ep.shadow)
                ? ep.shadow
                : {
                    offsetX: ep.shadow.offsetX ?? 2,
                    offsetY: ep.shadow.offsetY ?? 2,
                    blur: ep.shadow.blur ?? 4,
                    color: ep.shadow.color ?? '#000000',
                    opacity: ep.shadow.opacity ?? 0.6,
                  },
        shadowMode: Array.isArray(ep.shadow)
          ? ep.shadow.some((s) => (s.blur ?? 0) === 0)
            ? 'extrude'
            : 'neon'
          : 'single',
        animation: ep.animation ?? 'none',
        animationDuration:
          typeof ep.animationDuration === 'number' ? ep.animationDuration : 1.2,
        animationDelay:
          typeof ep.animationDelay === 'number' ? ep.animationDelay : 0,
        lineHeight: typeof ep.lineHeight === 'number' ? ep.lineHeight : 1.2,
        letterSpacing:
          ep.letterSpacing !== undefined ? String(ep.letterSpacing) : 'normal',
        rotation: ep.rotation ?? 0,
        skew: { x: ep.skew?.x ?? 0, y: ep.skew?.y ?? 0 },
        padding: ep.padding ?? 0,
      },
    });
    setBackgroundStyle(found.preferredBg ?? 'dark');
  }, [searchParams, applyPreset, setBackgroundStyle]);

  return (
    <Box
      id="playground"
      rounded
      outlined
      shadow="lg"
      className="mac-window scroll-mt-16 overflow-hidden"
    >
      <div className="mac-window-bar mac-traffic-active">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="mac-traffic-dot mac-traffic-red h-3 w-3" />
          <span className="mac-traffic-dot mac-traffic-yellow h-3 w-3" />
          <span className="mac-traffic-dot mac-traffic-green h-3 w-3" />
        </div>

        <Stack direction="row" alignItems="center" spacing={8} className="min-w-0">
          <Text
            size="xs"
            strong
            className="truncate text-xs font-medium text-foreground/85"
          >
            Creative Text Studio
          </Text>
          <Badge variant="primary" size="sm" pill className="hidden text-[10px] sm:inline-flex">
            Live
          </Badge>
        </Stack>

        <Stack direction="row" alignItems="center" spacing={6} className="shrink-0">
          <Button
            type="button"
            variant="ghost"
            size="xs"
            onClick={p.resetAll}
            className="gap-1"
          >
            <ButtonIcon>
              <RotateCcw aria-hidden="true" />
            </ButtonIcon>
            <ButtonText className="hidden sm:inline">Reset</ButtonText>
          </Button>
          <Button
            type="button"
            variant="outline"
            size="xs"
            onClick={p.randomizeText}
            className="gap-1"
          >
            <ButtonIcon>
              <Shuffle aria-hidden="true" />
            </ButtonIcon>
            <ButtonText className="hidden sm:inline">Shuffle</ButtonText>
          </Button>
        </Stack>
      </div>

      <div className="grid min-w-0 grid-cols-1 lg:grid-cols-[1fr_396px]">
        <div className="flex min-w-0 flex-col">
          <PlaygroundLivePreview
            text={p.text}
            onTextChange={p.setText}
            playgroundProps={p.playgroundProps}
            animationKey={p.animationKey}
            backgroundStyle={p.backgroundStyle}
            onBackgroundChange={p.setBackgroundStyle}
            previewContainerRef={previewContainerRef}
          />

          <div className="border-t border-[var(--hairline)] bg-card px-4 py-3">
            <StylePresetsSection
              presets={STYLE_PRESETS}
              activeName={p.activePresetName}
              onApply={p.applyPreset}
            />
          </div>
        </div>

        <aside className="mac-inspector min-w-0 border-t border-[var(--hairline)] lg:border-l lg:border-t-0">
          <PlaygroundControlTabs
            fontFamily={p.fontFamily}
            setFontFamily={p.setFontFamily}
            fontSize={p.fontSize}
            setFontSize={p.setFontSize}
            fontWeight={p.fontWeight}
            setFontWeight={p.setFontWeight}
            fontStyle={p.fontStyle}
            setFontStyle={p.setFontStyle}
            textAlign={p.textAlign}
            setTextAlign={p.setTextAlign}
            textTransform={p.textTransform}
            setTextTransform={p.setTextTransform}
            textDecoration={p.textDecoration}
            setTextDecoration={p.setTextDecoration}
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
            shadowMode={p.shadowMode}
            setShadowMode={p.setShadowMode}
            animation={p.animation}
            setAnimation={p.setAnimation}
            animationDuration={p.animationDuration}
            setAnimationDuration={p.setAnimationDuration}
            animationDelay={p.animationDelay}
            setAnimationDelay={p.setAnimationDelay}
            onReplay={p.replayAnimation}
            rotation={p.rotation}
            setRotation={p.setRotation}
            skew={p.skew}
            setSkew={p.setSkew}
            padding={p.padding}
            setPadding={p.setPadding}
          />
        </aside>
      </div>

      <div className="border-t border-[var(--hairline)]">
        <PlaygroundCodePanel
          playgroundProps={p.playgroundProps}
          previewContainerRef={previewContainerRef}
        />
      </div>
    </Box>
  );
};

export default EnhancedInteractiveDemo;
