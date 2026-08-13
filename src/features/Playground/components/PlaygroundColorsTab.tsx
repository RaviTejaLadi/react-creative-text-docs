import React from 'react';
import {
  ColorField,
  ControlField,
  NumberSlider,
  SubPanel,
  SwitchRow,
} from './ControlPrimitives';
import { OptionPills } from './OptionPills';
import type { GradientConfig } from '../playground-types';
import {
  setGradientFirstStop,
  setGradientLastStop,
} from '../playground-gradient-utils';

interface PlaygroundColorsTabProps {
  color: string;
  setColor: (v: string) => void;
  gradient: GradientConfig | null;
  setGradient: (v: GradientConfig | null) => void;
  opacity: number;
  setOpacity: (v: number) => void;
}

export const PlaygroundColorsTab: React.FC<PlaygroundColorsTabProps> = ({
  color,
  setColor,
  gradient,
  setGradient,
  opacity,
  setOpacity,
}) => (
  <div className="grid min-w-0 gap-x-6 gap-y-5 sm:grid-cols-2 xl:grid-cols-3">
    <ColorField
      id="playground-text-color"
      label="Text color"
      value={color}
      onChange={setColor}
      fallback="#ffffff"
    />

    <ControlField label="Opacity" value={`${Math.round(opacity * 100)}%`}>
      <NumberSlider
        aria-label="Opacity"
        value={opacity}
        onChange={setOpacity}
        min={0.1}
        max={1}
        step={0.05}
      />
    </ControlField>

    <SwitchRow
      id="gradient-toggle"
      label="Gradient fill"
      hint="Overrides the solid color"
      checked={!!gradient}
      onCheckedChange={(checked) =>
        setGradient(
          checked
            ? { colors: ['#6366f1', '#ec4899'], direction: 'horizontal' }
            : null
        )
      }
    />

    {gradient && (
      <SubPanel
        title={
          gradient.colors.length > 2
            ? 'Gradient — editing first and last stop'
            : 'Gradient stops'
        }
        className="sm:col-span-2 xl:col-span-3"
      >
        <ColorField
          id="gradient-start"
          label="Start"
          value={gradient.colors[0] ?? '#000000'}
          onChange={(next) => setGradient(setGradientFirstStop(gradient, next))}
        />
        <ColorField
          id="gradient-end"
          label="End"
          value={gradient.colors[gradient.colors.length - 1] ?? '#ffffff'}
          onChange={(next) => setGradient(setGradientLastStop(gradient, next))}
          fallback="#ffffff"
        />
        <ControlField label="Direction" className="sm:col-span-2">
          <OptionPills
            aria-label="Gradient direction"
            value={gradient.direction}
            onChange={(direction) => setGradient({ ...gradient, direction })}
            options={[
              { value: 'horizontal', label: 'Horizontal' },
              { value: 'vertical', label: 'Vertical' },
              { value: 'diagonal', label: 'Diagonal' },
            ]}
          />
        </ControlField>
      </SubPanel>
    )}
  </div>
);
