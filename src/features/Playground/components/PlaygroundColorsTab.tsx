import React from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { GradientConfig } from '../playground-types';
import { setGradientFirstStop, setGradientLastStop } from '../playground-gradient-utils';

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
      <Label className="text-sm font-medium">Solid text color</Label>
      <div className="flex gap-2">
        <Input
          type="color"
          value={color.length === 7 ? color : '#ffffff'}
          onChange={(e) => setColor(e.target.value)}
          className="h-11 w-14 shrink-0 cursor-pointer rounded-md border p-1"
          aria-label="Pick text color"
        />
        <Input
          type="text"
          value={color}
          onChange={(e) => {
            const value = e.target.value;
            if (value === '' || /^#[0-9A-Fa-f]{0,6}$/.test(value)) {
              setColor(value);
            }
          }}
          className="h-11 flex-1 font-mono text-sm"
          placeholder="#ffffff"
        />
      </div>
    </div>

    <div className="flex items-center justify-between rounded-lg border border-border/60 bg-muted/30 px-3 py-3">
      <div>
        <Label htmlFor="gradient-toggle" className="text-sm font-medium">
          Gradient fill
        </Label>
        <p className="text-xs text-muted-foreground">
          Overrides solid color when on
        </p>
      </div>
      <Switch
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
            <Label className="text-xs">Start</Label>
            <Input
              type="color"
              value={gradient.colors[0] ?? '#000000'}
              onChange={(e) =>
                setGradient(setGradientFirstStop(gradient, e.target.value))
              }
              className="h-10 w-full cursor-pointer rounded-md border p-1"
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs">End</Label>
            <Input
              type="color"
              value={
                gradient.colors[gradient.colors.length - 1] ?? '#ffffff'
              }
              onChange={(e) =>
                setGradient(setGradientLastStop(gradient, e.target.value))
              }
              className="h-10 w-full cursor-pointer rounded-md border p-1"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label className="text-sm font-medium">Direction</Label>
          <Select
            value={gradient.direction}
            onValueChange={(value) =>
              setGradient({
                ...gradient,
                direction: value as GradientConfig['direction'],
              })
            }
          >
            <SelectTrigger className="h-11 w-full">
              <SelectValue placeholder="Direction" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="horizontal">Horizontal</SelectItem>
              <SelectItem value="vertical">Vertical</SelectItem>
              <SelectItem value="diagonal">Diagonal</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    )}

    <div className="space-y-2">
      <Label className="text-sm font-medium">
        Opacity:{' '}
        <span className="tabular-nums text-foreground">
          {Math.round(opacity * 100)}%
        </span>
      </Label>
      <Slider
        value={[opacity]}
        onValueChange={([value]) => setOpacity(value)}
        min={0.1}
        max={1}
        step={0.05}
        className="py-1"
      />
    </div>
  </div>
);
