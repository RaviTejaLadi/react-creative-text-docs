import React from 'react';
import type { ShadowConfig } from 'react-creative-text';
import {
  ColorField,
  ControlField,
  NumberSlider,
  SubPanel,
  SwitchRow,
} from './ControlPrimitives';
import { OptionPills } from './OptionPills';
import {
  EXTRUDE_SHADOW_STACK,
  NEON_SHADOW_STACK,
  type PlaygroundShadowConfig,
  type ShadowPresetMode,
} from '../playground-types';
import { getPrimaryShadow } from '../playground-gradient-utils';

interface PlaygroundEffectsTabProps {
  strokeWidth: number;
  setStrokeWidth: (v: number) => void;
  strokeColor: string;
  setStrokeColor: (v: string) => void;
  shadow: PlaygroundShadowConfig | ShadowConfig[] | false;
  setShadow: (v: PlaygroundShadowConfig | ShadowConfig[] | false) => void;
  shadowMode: ShadowPresetMode;
  setShadowMode: (v: ShadowPresetMode) => void;
}

export const PlaygroundEffectsTab: React.FC<PlaygroundEffectsTabProps> = ({
  strokeWidth,
  setStrokeWidth,
  strokeColor,
  setStrokeColor,
  shadow,
  setShadow,
  shadowMode,
  setShadowMode,
}) => {
  const primary = getPrimaryShadow(shadow);

  const applyMode = (mode: ShadowPresetMode, baseColor = primary.color) => {
    setShadowMode(mode);
    if (mode === 'neon') {
      setShadow(NEON_SHADOW_STACK(baseColor));
    } else if (mode === 'extrude') {
      setShadow(EXTRUDE_SHADOW_STACK(baseColor));
    } else {
      setShadow({ ...primary, color: baseColor });
    }
  };

  return (
    <div className="grid min-w-0 gap-x-4 gap-y-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-1">
      <ControlField label="Stroke width" value={`${strokeWidth}px`}>
        <NumberSlider
          aria-label="Stroke width"
          value={strokeWidth}
          onChange={setStrokeWidth}
          min={0}
          max={12}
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
        hint="Single or layered SVG filters"
        checked={!!shadow}
        onCheckedChange={(checked) => {
          if (!checked) setShadow(false);
          else applyMode(shadowMode);
        }}
      />

      {shadow && (
        <SubPanel
          title="Shadow configuration"
          className="sm:col-span-2 lg:col-span-1"
        >
          <ControlField
            label="Layer mode"
            className="sm:col-span-2 lg:col-span-1"
          >
            <OptionPills
              aria-label="Shadow layer mode"
              value={shadowMode}
              onChange={(mode) => applyMode(mode)}
              options={[
                { value: 'single', label: 'Single' },
                { value: 'neon', label: 'Layered Neon' },
                { value: 'extrude', label: '3D Extrude' },
              ]}
            />
          </ControlField>

          <ColorField
            id="shadow-color"
            label="Shadow color"
            value={primary.color}
            onChange={(color) => {
              if (shadowMode === 'neon') setShadow(NEON_SHADOW_STACK(color));
              else if (shadowMode === 'extrude')
                setShadow(EXTRUDE_SHADOW_STACK(color));
              else setShadow({ ...primary, color });
            }}
          />

          {shadowMode === 'single' && (
            <>
              <ControlField label="Offset X" value={`${primary.offsetX}px`}>
                <NumberSlider
                  aria-label="Shadow offset X"
                  value={primary.offsetX}
                  onChange={(offsetX) => setShadow({ ...primary, offsetX })}
                  min={-24}
                  max={24}
                  step={1}
                />
              </ControlField>
              <ControlField label="Offset Y" value={`${primary.offsetY}px`}>
                <NumberSlider
                  aria-label="Shadow offset Y"
                  value={primary.offsetY}
                  onChange={(offsetY) => setShadow({ ...primary, offsetY })}
                  min={-24}
                  max={24}
                  step={1}
                />
              </ControlField>
              <ControlField label="Blur" value={`${primary.blur}px`}>
                <NumberSlider
                  aria-label="Shadow blur"
                  value={primary.blur}
                  onChange={(blur) => setShadow({ ...primary, blur })}
                  min={0}
                  max={28}
                  step={1}
                />
              </ControlField>
              <ControlField
                label="Shadow opacity"
                value={`${Math.round(primary.opacity * 100)}%`}
              >
                <NumberSlider
                  aria-label="Shadow opacity"
                  value={primary.opacity}
                  onChange={(opacity) => setShadow({ ...primary, opacity })}
                  min={0}
                  max={1}
                  step={0.05}
                />
              </ControlField>
            </>
          )}
        </SubPanel>
      )}
    </div>
  );
};
