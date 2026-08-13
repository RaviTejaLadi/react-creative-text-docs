import React, { useState } from 'react';
import { Move3D, Palette, Sparkles, Type } from 'lucide-react';
import { Card, CardContent, Tab, Tabs } from 'kalki-ui';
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

export const PlaygroundControlTabs: React.FC<PlaygroundControlTabsProps> = (
  props
) => {
  const [tab, setTab] = useState<TabValue>('typography');

  return (
    <Card className="border-border/45 bg-card/90 shadow-none">
      <CardContent className="overflow-visible p-0">
        <Tabs
          active={tab}
          onTabChange={(v) => setTab(v as TabValue)}
          variant="light"
          size="sm"
          className="w-full overflow-visible p-0 [&_.overflow-y-auto]:overflow-visible"
        >
          <Tab
            value="typography"
            label="Type"
            leftIcon={<Type className="h-4 w-4" />}
          >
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
          </Tab>
          <Tab
            value="colors"
            label="Colors"
            leftIcon={<Palette className="h-4 w-4" />}
          >
            <PlaygroundColorsTab
              color={props.color}
              setColor={props.setColor}
              gradient={props.gradient}
              setGradient={props.setGradient}
              opacity={props.opacity}
              setOpacity={props.setOpacity}
            />
          </Tab>
          <Tab
            value="effects"
            label="Effects"
            leftIcon={<Sparkles className="h-4 w-4" />}
          >
            <PlaygroundEffectsTab
              strokeWidth={props.strokeWidth}
              setStrokeWidth={props.setStrokeWidth}
              strokeColor={props.strokeColor}
              setStrokeColor={props.setStrokeColor}
              shadow={props.shadow}
              setShadow={props.setShadow}
            />
          </Tab>
          <Tab
            value="transform"
            label="3D"
            leftIcon={<Move3D className="h-4 w-4" />}
          >
            <PlaygroundTransformTab
              rotation={props.rotation}
              setRotation={props.setRotation}
              skew={props.skew}
              setSkew={props.setSkew}
            />
          </Tab>
        </Tabs>
      </CardContent>
    </Card>
  );
};
