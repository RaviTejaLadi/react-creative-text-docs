import React, { useState } from 'react';
import { Move3D, Palette, Sparkles, Type } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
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

const tabTriggerClass =
  'flex flex-1 items-center justify-center gap-1.5 rounded-md py-2.5 text-xs font-medium transition-all data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm sm:text-sm';

export const PlaygroundControlTabs: React.FC<PlaygroundControlTabsProps> = (
  props
) => {
  const [tab, setTab] = useState<TabValue>('typography');

  return (
    <Card className="overflow-hidden border-border/60 bg-card/90 shadow-md backdrop-blur-sm">
      <CardContent className="p-0">
        <Tabs
          value={tab}
          onValueChange={(v) => setTab(v as TabValue)}
          className="w-full"
        >
          <div className="border-b border-border/50 bg-muted/40 p-2">
            <TabsList className="grid h-auto w-full grid-cols-4 gap-1 rounded-lg bg-muted/60 p-1">
              <TabsTrigger
                value="typography"
                className={tabTriggerClass}
                title="Typography"
              >
                <Type className="h-4 w-4 shrink-0" aria-hidden />
                <span className="hidden sm:inline">Type</span>
              </TabsTrigger>
              <TabsTrigger value="colors" className={tabTriggerClass} title="Colors">
                <Palette className="h-4 w-4 shrink-0" aria-hidden />
                <span className="hidden sm:inline">Colors</span>
              </TabsTrigger>
              <TabsTrigger value="effects" className={tabTriggerClass} title="Effects">
                <Sparkles className="h-4 w-4 shrink-0" aria-hidden />
                <span className="hidden sm:inline">Effects</span>
              </TabsTrigger>
              <TabsTrigger
                value="transform"
                className={tabTriggerClass}
                title="Transform"
              >
                <Move3D className="h-4 w-4 shrink-0" aria-hidden />
                <span className="hidden sm:inline">3D</span>
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="typography" className="m-0 border-0 p-5 sm:p-6">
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

          <TabsContent value="colors" className="m-0 border-0 p-5 sm:p-6">
            <PlaygroundColorsTab
              color={props.color}
              setColor={props.setColor}
              gradient={props.gradient}
              setGradient={props.setGradient}
              opacity={props.opacity}
              setOpacity={props.setOpacity}
            />
          </TabsContent>

          <TabsContent value="effects" className="m-0 border-0 p-5 sm:p-6">
            <PlaygroundEffectsTab
              strokeWidth={props.strokeWidth}
              setStrokeWidth={props.setStrokeWidth}
              strokeColor={props.strokeColor}
              setStrokeColor={props.setStrokeColor}
              shadow={props.shadow}
              setShadow={props.setShadow}
            />
          </TabsContent>

          <TabsContent value="transform" className="m-0 border-0 p-5 sm:p-6">
            <PlaygroundTransformTab
              rotation={props.rotation}
              setRotation={props.setRotation}
              skew={props.skew}
              setSkew={props.setSkew}
            />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};
