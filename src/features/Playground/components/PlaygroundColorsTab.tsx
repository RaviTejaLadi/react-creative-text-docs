import React from 'react';
import {
  FieldInput,
  FieldLabel,
  FieldSlider,
  FieldSwitch,
} from '@/components/fields';
import type { GradientConfig } from '../playground-types';
import { setGradientFirstStop, setGradientLastStop } from '../playground-gradient-utils';
import { OptionPills } from './OptionPills';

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
  <div className="space-y-6">
    <div className="space-y-2">
      <FieldLabel>Solid text color</FieldLabel>
      <div className="flex gap-2">
        <FieldInput
          type="color"
          value={color.length === 7 ? color : '#ffffff'}
          onChange={(e) => setColor(e.target.value)}
          className="h-11 w-14 shrink-0 cursor-pointer p-1"
          aria-label="Pick text color"
        />
        <FieldInput
          type="text"
          value={color}
          onChange={(e) => {
            const value = e.target.value;
            if (value === '' || /^#[0-9A-Fa-f]{0,6}$/.test(value)) {
              setColor(value);
            }
          }}
          className="h-11 flex-1 font-mono"
          placeholder="#ffffff"
        />
      </div>
    </div>

    <div className="flex items-center justify-between rounded-lg border border-border/60 bg-muted/30 px-3 py-3">
      <div>
        <FieldLabel htmlFor="gradient-toggle">Gradient fill</FieldLabel>
        <p className="text-xs text-muted-foreground">
          Overrides solid color when on
        </p>
      </div>
      <FieldSwitch
        id="gradient-toggle"
        checked={!!gradient}
        onCheckedChange={(checked) => {
          if (checked) {
            setGradient({
              colors: ['#6366f1', '#ec4899'],
              direction: 'horizontal',
            });
          } else {
            setGradient(null);
          }
        }}
      />
    </div>

    {gradient && (
      <div className="space-y-4 rounded-xl border border-border/60 bg-muted/25 p-4">
        <p className="text-xs font-medium text-muted-foreground">
          {gradient.colors.length > 2
            ? 'Editing first and last stops (middle colors preserved)'
            : 'Two-color gradient'}
        </p>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <FieldLabel className="text-xs">Start</FieldLabel>
            <FieldInput
              type="color"
              value={gradient.colors[0] ?? '#000000'}
              onChange={(e) =>
                setGradient(setGradientFirstStop(gradient, e.target.value))
              }
              className="h-10 w-full cursor-pointer p-1"
            />
          </div>
          <div className="space-y-1.5">
            <FieldLabel className="text-xs">End</FieldLabel>
            <FieldInput
              type="color"
              value={gradient.colors[gradient.colors.length - 1] ?? '#ffffff'}
              onChange={(e) =>
                setGradient(setGradientLastStop(gradient, e.target.value))
              }
              className="h-10 w-full cursor-pointer p-1"
            />
          </div>
        </div>

        <div className="space-y-2">
          <FieldLabel>Direction</FieldLabel>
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
        </div>
      </div>
    )}

    <div className="space-y-2">
      <FieldLabel>
        Opacity:{' '}
        <span className="tabular-nums text-foreground">
          {Math.round(opacity * 100)}%
        </span>
      </FieldLabel>
      <FieldSlider
        value={opacity}
        onChange={(e) => setOpacity(Number(e.target.value))}
        min={0.1}
        max={1}
        step={0.05}
      />
    </div>
  </div>
);
