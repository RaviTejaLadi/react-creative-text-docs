import React from 'react';
import type {
  TextAlignType,
  TextDecorationType,
  TextTransformType,
} from 'react-creative-text';
import { Dropdown } from 'kalki-ui';
import { ControlField, NumberSlider } from './ControlPrimitives';
import { FontFamilyPicker } from './FontFamilyPicker';
import { OptionPills } from './OptionPills';

interface PlaygroundTypographyTabProps {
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
}

const FONT_WEIGHTS = [
  { value: '300', label: 'Light (300)' },
  { value: '400', label: 'Regular (400)' },
  { value: '500', label: 'Medium (500)' },
  { value: '600', label: 'SemiBold (600)' },
  { value: '700', label: 'Bold (700)' },
  { value: '800', label: 'ExtraBold (800)' },
  { value: '900', label: 'Black (900)' },
];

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
  fontWeight,
  setFontWeight,
  fontStyle,
  setFontStyle,
  textAlign,
  setTextAlign,
  textTransform,
  setTextTransform,
  textDecoration,
  setTextDecoration,
  letterSpacing,
  setLetterSpacing,
  lineHeight,
  setLineHeight,
}) => (
  <div className="grid min-w-0 gap-x-4 gap-y-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-1">
    <ControlField label="Font family" htmlFor="playground-font-family">
      <FontFamilyPicker
        id="playground-font-family"
        value={fontFamily}
        onChange={setFontFamily}
      />
    </ControlField>

    <ControlField
      label="Font weight"
      hint="Single-weight display fonts fall back gracefully"
    >
      <Dropdown
        value={String(fontWeight)}
        onValueChange={(next) => setFontWeight(Number(next))}
      >
        <Dropdown.Trigger className="w-full">
          <Dropdown.Value />
        </Dropdown.Trigger>
        <Dropdown.Content>
          {FONT_WEIGHTS.map((w) => (
            <Dropdown.Item key={w.value} value={w.value}>
              {w.label}
            </Dropdown.Item>
          ))}
        </Dropdown.Content>
      </Dropdown>
    </ControlField>

    <ControlField label="Font style">
      <OptionPills
        aria-label="Font style"
        value={fontStyle}
        onChange={setFontStyle}
        options={[
          { value: 'normal', label: 'Normal' },
          { value: 'italic', label: 'Italic' },
        ]}
      />
    </ControlField>

    <ControlField label="Font size" value={`${fontSize}px`}>
      <NumberSlider
        aria-label="Font size"
        value={fontSize}
        onChange={setFontSize}
        min={20}
        max={160}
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
        min={-4}
        max={24}
        step={1}
      />
    </ControlField>

    <ControlField label="Line height" value={lineHeight.toFixed(2)}>
      <NumberSlider
        aria-label="Line height"
        value={lineHeight}
        onChange={setLineHeight}
        min={0.8}
        max={2.2}
        step={0.05}
      />
    </ControlField>

    <ControlField label="Alignment">
      <OptionPills
        aria-label="Text alignment"
        value={textAlign}
        onChange={setTextAlign}
        options={[
          { value: 'left', label: 'Left' },
          { value: 'center', label: 'Center' },
          { value: 'right', label: 'Right' },
        ]}
      />
    </ControlField>

    <ControlField label="Text transform">
      <OptionPills
        aria-label="Text transform"
        value={textTransform}
        onChange={setTextTransform}
        options={[
          { value: 'none', label: 'None' },
          { value: 'uppercase', label: 'AA' },
          { value: 'lowercase', label: 'aa' },
          { value: 'capitalize', label: 'Aa' },
        ]}
      />
    </ControlField>

    <ControlField label="Decoration">
      <OptionPills
        aria-label="Text decoration"
        value={textDecoration}
        onChange={setTextDecoration}
        options={[
          { value: 'none', label: 'None' },
          { value: 'underline', label: 'Under' },
          { value: 'line-through', label: 'Strike' },
        ]}
      />
    </ControlField>
  </div>
);
