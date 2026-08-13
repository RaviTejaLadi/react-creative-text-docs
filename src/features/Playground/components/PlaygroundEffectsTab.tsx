import React from 'react';
import {
  ColorField,
  ControlField,
  NumberSlider,
  SubPanel,
  SwitchRow,
} from './ControlPrimitives';
import type { ShadowConfig } from '../playground-types';

interface PlaygroundEffectsTabProps {
  strokeWidth: number;
  setStrokeWidth: (v: number) => void;
  strokeColor: string;
  setStrokeColor: (v: string) => void;
  shadow: ShadowConfig | false;
  setShadow: (v: ShadowConfig | false) => void;
}

export const PlaygroundEffectsTab: React.FC<PlaygroundEffectsTabProps> = ({
  strokeWidth,
  setStrokeWidth,
  strokeColor,
  setStrokeColor,
  shadow,
  setShadow,
}) => (
  <div className="grid min-w-0 gap-x-6 gap-y-5 sm:grid-cols-2 xl:grid-cols-3">
    <ControlField label="Stroke width" value={`${strokeWidth}px`}>
      <NumberSlider
        aria-label="Stroke width"
        value={strokeWidth}
        onChange={setStrokeWidth}
        min={0}
        max={10}
        step={0.5}
      />
    </ControlField>

    <ColorField
      id="playground-stroke-color"
      label="Stroke color"
      value={strokeColor}
      onChange={setStrokeColor}
    />

    <SwitchRow
      id="shadow-toggle"
      label="Drop shadow"
      hint="Rendered with SVG feDropShadow"
      checked={!!shadow}
      onCheckedChange={(checked) =>
        setShadow(
          checked
            ? { offsetX: 4, offsetY: 4, blur: 8, color: '#000000', opacity: 0.45 }
            : false
        )
      }
    />

    {shadow && typeof shadow === 'object' && (
      <SubPanel title="Shadow" className="sm:col-span-2 xl:col-span-3">
        <ControlField label="Offset X" value={`${shadow.offsetX}px`}>
          <NumberSlider
            aria-label="Shadow offset X"
            value={shadow.offsetX}
            onChange={(offsetX) => setShadow({ ...shadow, offsetX })}
            min={-20}
            max={20}
            step={1}
          />
        </ControlField>
        <ControlField label="Offset Y" value={`${shadow.offsetY}px`}>
          <NumberSlider
            aria-label="Shadow offset Y"
            value={shadow.offsetY}
            onChange={(offsetY) => setShadow({ ...shadow, offsetY })}
            min={-20}
            max={20}
            step={1}
          />
        </ControlField>
        <ControlField label="Blur" value={`${shadow.blur}px`}>
          <NumberSlider
            aria-label="Shadow blur"
            value={shadow.blur}
            onChange={(blur) => setShadow({ ...shadow, blur })}
            min={0}
            max={30}
            step={1}
          />
        </ControlField>
        <ControlField
          label="Shadow opacity"
          value={`${Math.round(shadow.opacity * 100)}%`}
        >
          <NumberSlider
            aria-label="Shadow opacity"
            value={shadow.opacity}
            onChange={(opacity) => setShadow({ ...shadow, opacity })}
            min={0}
            max={1}
            step={0.05}
          />
        </ControlField>
        <ColorField
          id="shadow-color"
          label="Shadow color"
          value={shadow.color}
          onChange={(color) => setShadow({ ...shadow, color })}
        />
      </SubPanel>
    )}
  </div>
);
