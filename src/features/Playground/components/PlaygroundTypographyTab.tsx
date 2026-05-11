import React from 'react';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { FontFamilyPicker } from './FontFamilyPicker';
import type { PlaygroundTextProps } from '../playground-types';

interface PlaygroundTypographyTabProps {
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
}

function letterSpacingToNumber(ls: string | 'normal'): number {
  if (ls === 'normal') return 0;
  const n = Number(String(ls).replace(/px$/i, '').trim());
  return Number.isFinite(n) ? n : 0;
}

export const PlaygroundTypographyTab: React.FC<
  PlaygroundTypographyTabProps
> = ({
  fontFamily,
  setFontFamily,
  fontSize,
  setFontSize,
  textTransform,
  setTextTransform,
  letterSpacing,
  setLetterSpacing,
  lineHeight,
  setLineHeight,
}) => (
  <div className="space-y-6">
    <FontFamilyPicker value={fontFamily} onChange={setFontFamily} />

    <div className="space-y-2">
      <Label className="text-sm font-medium">
        Font size: <span className="tabular-nums text-foreground">{fontSize}px</span>
      </Label>
      <Slider
        value={[fontSize]}
        onValueChange={([value]) => setFontSize(value)}
        min={16}
        max={200}
        step={2}
        className="py-1"
      />
    </div>

    <div className="space-y-2">
      <Label className="text-sm font-medium">Text transform</Label>
      <Select
        value={textTransform}
        onValueChange={(v) =>
          setTextTransform(v as PlaygroundTextProps['textTransform'])
        }
      >
        <SelectTrigger className="h-11 w-full">
          <SelectValue placeholder="Transform" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="none">None</SelectItem>
          <SelectItem value="uppercase">UPPERCASE</SelectItem>
          <SelectItem value="lowercase">lowercase</SelectItem>
          <SelectItem value="capitalize">Capitalize</SelectItem>
        </SelectContent>
      </Select>
    </div>

    <div className="space-y-2">
      <Label className="text-sm font-medium">
        Letter spacing:{' '}
        <span className="tabular-nums text-foreground">
          {letterSpacing === 'normal' ? 'Normal' : letterSpacing}
        </span>
      </Label>
      <Slider
        value={[letterSpacingToNumber(letterSpacing)]}
        onValueChange={([value]) =>
          setLetterSpacing(value === 0 ? 'normal' : `${value}px`)
        }
        min={-3}
        max={20}
        step={1}
        className="py-1"
      />
    </div>

    <div className="space-y-2">
      <Label className="text-sm font-medium">
        Line height:{' '}
        <span className="tabular-nums text-foreground">{lineHeight}</span>
      </Label>
      <Slider
        value={[lineHeight]}
        onValueChange={([value]) => setLineHeight(value)}
        min={0.8}
        max={2.5}
        step={0.1}
        className="py-1"
      />
    </div>
  </div>
);
