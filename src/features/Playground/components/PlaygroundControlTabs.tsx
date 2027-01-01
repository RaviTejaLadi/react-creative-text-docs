import React from 'react';
import { Badge, Stack, Tab, Tabs, Text } from 'kalki-ui';
import type {
  AnimationType,
  ShadowConfig,
  TextAlignType,
  TextDecorationType,
  TextTransformType,
} from 'react-creative-text';
import type {
  PlaygroundGradientConfig,
  PlaygroundShadowConfig,
  ShadowPresetMode,
  SkewConfig,
} from '../playground-types';
import { PlaygroundTypographyTab } from './PlaygroundTypographyTab';
import { PlaygroundColorsTab } from './PlaygroundColorsTab';
import { PlaygroundEffectsTab } from './PlaygroundEffectsTab';
import { PlaygroundMotionTab } from './PlaygroundMotionTab';
import { PlaygroundTransformTab } from './PlaygroundTransformTab';

interface PlaygroundControlTabsProps {
  fontFamily: string;
  setFontFamily: (v: string) => void;
  fontSize: number;
  setFontSize: (v: number) => void;
  fontWeight: number;
  setFontWeight: (v: number) => void;
  fontStyle: 'normal' | 'italic';
  setFontStyle: (v: 'normal' | 'italic') => void;
  textAlign: TextAlignType;
  setTextAlign: (v: TextAlignType) => void;
  textTransform: TextTransformType;
  setTextTransform: (v: TextTransformType) => void;
  textDecoration: TextDecorationType;
  setTextDecoration: (v: TextDecorationType) => void;
  letterSpacing: string | 'normal';
  setLetterSpacing: (v: string | 'normal') => void;
  lineHeight: number;
  setLineHeight: (v: number) => void;
  color: string;
  setColor: (v: string) => void;
  gradient: PlaygroundGradientConfig | null;
  setGradient: (v: PlaygroundGradientConfig | null) => void;
  opacity: number;
  setOpacity: (v: number) => void;
  strokeWidth: number;
  setStrokeWidth: (v: number) => void;
  strokeColor: string;
  setStrokeColor: (v: string) => void;
  shadow: PlaygroundShadowConfig | ShadowConfig[] | false;
  setShadow: (v: PlaygroundShadowConfig | ShadowConfig[] | false) => void;
  shadowMode: ShadowPresetMode;
  setShadowMode: (v: ShadowPresetMode) => void;
  animation: AnimationType;
  setAnimation: (v: AnimationType) => void;
  animationDuration: number;
  setAnimationDuration: (v: number) => void;
  animationDelay: number;
  setAnimationDelay: (v: number) => void;
  onReplay: () => void;
  rotation: number;
  setRotation: (v: number) => void;
  skew: SkewConfig;
  setSkew: (v: SkewConfig) => void;
  padding: number;
  setPadding: (v: number) => void;
}

const FLAT_BODY_STYLES: React.CSSProperties = {
  border: 'none',
  background: 'transparent',
  boxShadow: 'none',
  borderRadius: 0,
  overflow: 'visible',
};

export const PlaygroundControlTabs: React.FC<PlaygroundControlTabsProps> = (
  props
) => (
  <div className="min-w-0 p-3.5">
    <Stack
      direction="row"
      alignItems="center"
      justifyContent="between"
      className="mb-2.5"
    >
      <Text
        size="xs"
        variant="secondary"
        className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground"
      >
        Inspector
      </Text>
      <Badge variant="secondary" size="sm" className="text-[10px]">
        33 props
      </Badge>
    </Stack>
    <Tabs
      size="sm"
      aria-label="Text inspector controls"
      bodyStyles={FLAT_BODY_STYLES}
    >
      <Tab label="Type" value="typography" className="p-0 pt-2.5">
        <PlaygroundTypographyTab
          fontFamily={props.fontFamily}
          setFontFamily={props.setFontFamily}
          fontSize={props.fontSize}
          setFontSize={props.setFontSize}
          fontWeight={props.fontWeight}
          setFontWeight={props.setFontWeight}
          fontStyle={props.fontStyle}
          setFontStyle={props.setFontStyle}
          textAlign={props.textAlign}
          setTextAlign={props.setTextAlign}
          textTransform={props.textTransform}
          setTextTransform={props.setTextTransform}
          textDecoration={props.textDecoration}
          setTextDecoration={props.setTextDecoration}
          letterSpacing={props.letterSpacing}
          setLetterSpacing={props.setLetterSpacing}
          lineHeight={props.lineHeight}
          setLineHeight={props.setLineHeight}
        />
      </Tab>

      <Tab label="Color" value="colors" className="p-0 pt-2.5">
        <PlaygroundColorsTab
          color={props.color}
          setColor={props.setColor}
          gradient={props.gradient}
          setGradient={props.setGradient}
          opacity={props.opacity}
          setOpacity={props.setOpacity}
        />
      </Tab>

      <Tab label="FX" value="effects" className="p-0 pt-2.5">
        <PlaygroundEffectsTab
          strokeWidth={props.strokeWidth}
          setStrokeWidth={props.setStrokeWidth}
          strokeColor={props.strokeColor}
          setStrokeColor={props.setStrokeColor}
          shadow={props.shadow}
          setShadow={props.setShadow}
          shadowMode={props.shadowMode}
          setShadowMode={props.setShadowMode}
        />
      </Tab>

      <Tab label="Motion" value="motion" className="p-0 pt-2.5">
        <PlaygroundMotionTab
          animation={props.animation}
          setAnimation={props.setAnimation}
          animationDuration={props.animationDuration}
          setAnimationDuration={props.setAnimationDuration}
          animationDelay={props.animationDelay}
          setAnimationDelay={props.setAnimationDelay}
          onReplay={props.onReplay}
        />
      </Tab>

      <Tab label="3D" value="transform" className="p-0 pt-2.5">
        <PlaygroundTransformTab
          rotation={props.rotation}
          setRotation={props.setRotation}
          skew={props.skew}
          setSkew={props.setSkew}
          padding={props.padding}
          setPadding={props.setPadding}
        />
      </Tab>
    </Tabs>
  </div>
);
