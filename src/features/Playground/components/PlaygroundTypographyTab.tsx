import React from 'react';
import { FieldLabel, FieldSlider } from '@/components/fields';
import { FontFamilyPicker } from './FontFamilyPicker';
import { OptionPills } from './OptionPills';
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
      <FieldLabel>
        Font size:{' '}
        <span className="tabular-nums text-foreground">{fontSize}px</span>
      </FieldLabel>
      <FieldSlider
        value={fontSize}
        onChange={(e) => setFontSize(Number(e.target.value))}
        min={16}
        max={200}
        step={2}
      />
    </div>

    <div className="space-y-2">
      <FieldLabel>Text transform</FieldLabel>
      <OptionPills
        aria-label="Text transform"
        value={textTransform}
        onChange={setTextTransform}
        options={[
          { value: 'none', label: 'None' },
          { value: 'uppercase', label: 'UPPER' },
          { value: 'lowercase', label: 'lower' },
          { value: 'capitalize', label: 'Title' },
        ]}
      />
    </div>

    <div className="space-y-2">
      <FieldLabel>
        Letter spacing:{' '}
        <span className="tabular-nums text-foreground">
          {letterSpacing === 'normal' ? 'Normal' : letterSpacing}
        </span>
      </FieldLabel>
      <FieldSlider
        value={letterSpacingToNumber(letterSpacing)}
        onChange={(e) => {
          const value = Number(e.target.value);
          setLetterSpacing(value === 0 ? 'normal' : `${value}px`);
        }}
        min={-3}
        max={20}
        step={1}
      />
    </div>

    <div className="space-y-2">
      <FieldLabel>
        Line height:{' '}
        <span className="tabular-nums text-foreground">{lineHeight}</span>
      </FieldLabel>
      <FieldSlider
        value={lineHeight}
        onChange={(e) => setLineHeight(Number(e.target.value))}
        min={0.8}
        max={2.5}
        step={0.1}
      />
    </div>
  </div>
);
