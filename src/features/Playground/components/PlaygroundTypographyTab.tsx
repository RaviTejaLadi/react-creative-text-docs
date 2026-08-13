import React from 'react';
import { ControlField, NumberSlider } from './ControlPrimitives';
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
  <div className="grid min-w-0 gap-x-6 gap-y-5 sm:grid-cols-2 xl:grid-cols-3">
    <ControlField label="Font family" htmlFor="playground-font-family">
      <FontFamilyPicker
        id="playground-font-family"
        value={fontFamily}
        onChange={setFontFamily}
      />
    </ControlField>

    <ControlField label="Font size" value={`${fontSize}px`}>
      <NumberSlider
        aria-label="Font size"
        value={fontSize}
        onChange={setFontSize}
        min={16}
        max={200}
        step={2}
      />
    </ControlField>

    <ControlField
      label="Letter spacing"
      value={letterSpacing === 'normal' ? 'normal' : letterSpacing}
    >
      <NumberSlider
        aria-label="Letter spacing"
        value={letterSpacingToNumber(letterSpacing)}
        onChange={(value) =>
          setLetterSpacing(value === 0 ? 'normal' : `${value}px`)
        }
        min={-3}
        max={20}
        step={1}
      />
    </ControlField>

    <ControlField label="Line height" value={lineHeight.toFixed(1)}>
      <NumberSlider
        aria-label="Line height"
        value={lineHeight}
        onChange={setLineHeight}
        min={0.8}
        max={2.5}
        step={0.1}
      />
    </ControlField>

    <ControlField label="Text transform" className="sm:col-span-2">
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
    </ControlField>
  </div>
);
