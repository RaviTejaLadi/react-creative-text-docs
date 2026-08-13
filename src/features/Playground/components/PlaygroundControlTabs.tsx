import React, { useState } from 'react';
import { Move3D, Palette, Sparkles, Type } from 'lucide-react';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import type {
  GradientConfig,
  PlaygroundTextProps,
  ShadowConfig,
  SkewConfig,
  TabValue,
} from '../playground-types';
import { PlaygroundTypographyTab } from './PlaygroundTypographyTab';
import { PlaygroundColorsTab } from './PlaygroundColorsTab';
import { PlaygroundEffectsTab } from './PlaygroundEffectsTab';
import { PlaygroundTransformTab } from './PlaygroundTransformTab';

interface PlaygroundControlTabsProps {
  fontFamily: string;
  setFontFamily: (v: string) => void;
  fontSize: number;
  setFontSize: (v: number) => void;
  textTransform: PlaygroundTextProps['textTransform'];
  setTextTransform: (v: PlaygroundTextProps['textTransform']) => void;
  letterSpacing: string | 'normal';
  setLetterSpacing: (v: string | 'normal') => void;
  lineHeight: number;
  setLineHeight: (v: number) => void;
  color: string;
  setColor: (v: string) => void;
  gradient: GradientConfig | null;
  setGradient: (v: GradientConfig | null) => void;
  opacity: number;
  setOpacity: (v: number) => void;
  strokeWidth: number;
  setStrokeWidth: (v: number) => void;
  strokeColor: string;
  setStrokeColor: (v: string) => void;
  shadow: ShadowConfig | false;
  setShadow: (v: ShadowConfig | false) => void;
  rotation: number;
  setRotation: (v: number) => void;
  skew: SkewConfig;
  setSkew: (v: SkewConfig) => void;
}

const TAB_HINTS: Record<TabValue, string> = {
  typography: 'Font, size and spacing',
  colors: 'Solid fill, gradient and opacity',
  effects: 'Stroke and drop shadow',
  transform: 'Rotation and skew',
};

const PANEL_CLASS = 'px-4 py-5 sm:px-5';

export const PlaygroundControlTabs: React.FC<PlaygroundControlTabsProps> = (
  props
) => {
  const [tab, setTab] = useState<TabValue>('typography');

  return (
    <Tabs
      value={tab}
      onValueChange={(value) => setTab(value as TabValue)}
      className="min-w-0 overflow-hidden rounded-xl border border-border/45 bg-card/60"
    >
      <div className="flex flex-col gap-2 border-b border-border/40 p-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-4">
        <TabsList className="w-full sm:w-auto">
          <TabsTrigger value="typography" className="flex-1 sm:flex-none">
            <Type aria-hidden />
            Type
          </TabsTrigger>
          <TabsTrigger value="colors" className="flex-1 sm:flex-none">
            <Palette aria-hidden />
            Colors
          </TabsTrigger>
          <TabsTrigger value="effects" className="flex-1 sm:flex-none">
            <Sparkles aria-hidden />
            Effects
          </TabsTrigger>
          <TabsTrigger value="transform" className="flex-1 sm:flex-none">
            <Move3D aria-hidden />
            3D
          </TabsTrigger>
        </TabsList>
        <p className="text-xs text-muted-foreground">{TAB_HINTS[tab]}</p>
      </div>

      <TabsContent value="typography" className={PANEL_CLASS}>
        <PlaygroundTypographyTab
          fontFamily={props.fontFamily}
          setFontFamily={props.setFontFamily}
          fontSize={props.fontSize}
          setFontSize={props.setFontSize}
          textTransform={props.textTransform}
          setTextTransform={props.setTextTransform}
          letterSpacing={props.letterSpacing}
          setLetterSpacing={props.setLetterSpacing}
          lineHeight={props.lineHeight}
          setLineHeight={props.setLineHeight}
        />
      </TabsContent>

      <TabsContent value="colors" className={PANEL_CLASS}>
        <PlaygroundColorsTab
          color={props.color}
          setColor={props.setColor}
          gradient={props.gradient}
          setGradient={props.setGradient}
          opacity={props.opacity}
          setOpacity={props.setOpacity}
        />
      </TabsContent>

      <TabsContent value="effects" className={PANEL_CLASS}>
        <PlaygroundEffectsTab
          strokeWidth={props.strokeWidth}
          setStrokeWidth={props.setStrokeWidth}
          strokeColor={props.strokeColor}
          setStrokeColor={props.setStrokeColor}
          shadow={props.shadow}
          setShadow={props.setShadow}
        />
      </TabsContent>

      <TabsContent value="transform" className={PANEL_CLASS}>
        <PlaygroundTransformTab
          rotation={props.rotation}
          setRotation={props.setRotation}
          skew={props.skew}
          setSkew={props.setSkew}
        />
      </TabsContent>
    </Tabs>
  );
};
