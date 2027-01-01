import React from 'react';
import {
  ColorField,
  ControlField,
  NumberSlider,
  SubPanel,
  SwitchRow,
} from './ControlPrimitives';
import { OptionPills } from './OptionPills';
import type { PlaygroundGradientConfig } from '../playground-types';
import {
  setGradientFirstStop,
  setGradientLastStop,
} from '../playground-gradient-utils';

interface PlaygroundColorsTabProps {
  color: string;
  setColor: (v: string) => void;
  gradient: PlaygroundGradientConfig | null;
  setGradient: (v: PlaygroundGradientConfig | null) => void;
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
  <div className="grid min-w-0 gap-x-4 gap-y-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-1">
    <ColorField
      id="playground-text-color"
      label="Solid fill"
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
      hint="Replaces solid color"
      checked={!!gradient}
      onCheckedChange={(checked) =>
        setGradient(
          checked
            ? {
                colors: ['#38bdf8', '#818cf8', '#f472b6'],
                type: 'linear',
                direction: 'horizontal',
                angle: 120,
                animated: false,
              }
            : null
        )
      }
    />

    {gradient && (
      <SubPanel
        title={
          gradient.colors.length > 2
            ? `Gradient settings (${gradient.colors.length} stops — editing first & last)`
            : 'Gradient settings'
        }
        className="sm:col-span-2 lg:col-span-1"
      >
        <ControlField label="Gradient type">
          <OptionPills
            aria-label="Gradient type"
            value={gradient.type}
            onChange={(type) => setGradient({ ...gradient, type })}
            options={[
              { value: 'linear', label: 'Linear' },
              { value: 'radial', label: 'Radial' },
            ]}
          />
        </ControlField>

        <ColorField
          id="gradient-start"
          label="Start stop"
          value={gradient.colors[0] ?? '#38bdf8'}
          onChange={(next) => setGradient(setGradientFirstStop(gradient, next))}
          fallback="#38bdf8"
        />

        <ColorField
          id="gradient-end"
          label="End stop"
          value={gradient.colors[gradient.colors.length - 1] ?? '#f472b6'}
          onChange={(next) => setGradient(setGradientLastStop(gradient, next))}
          fallback="#f472b6"
        />

        {gradient.type === 'linear' && (
          <>
            <ControlField label="Direction preset">
              <OptionPills
                aria-label="Gradient direction"
                value={gradient.direction}
                onChange={(direction) =>
                  setGradient({ ...gradient, direction, angle: undefined })
                }
                options={[
                  { value: 'horizontal', label: 'H' },
                  { value: 'vertical', label: 'V' },
                  { value: 'diagonal', label: '↘' },
                  { value: 'diagonal-reverse', label: '↙' },
                ]}
              />
            </ControlField>

            <ControlField
              label="Custom angle"
              value={
                gradient.angle !== undefined ? `${gradient.angle}°` : 'preset'
              }
            >
              <NumberSlider
                aria-label="Gradient angle"
                value={gradient.angle ?? 90}
                onChange={(angle) => setGradient({ ...gradient, angle })}
                min={0}
                max={360}
                step={5}
              />
            </ControlField>
          </>
        )}

        <SwitchRow
          id="gradient-animated-toggle"
          label="Animate gradient"
          hint="Smooth SVG flow (respects reduced motion)"
          checked={gradient.animated}
          onCheckedChange={(animated) => setGradient({ ...gradient, animated })}
        />
      </SubPanel>
    )}
  </div>
);
