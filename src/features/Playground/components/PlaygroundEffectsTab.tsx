import React from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import type { ShadowConfig } from '../playground-types';

function hexForColorInput(c: string): string {
  if (/^#[0-9A-Fa-f]{6}$/i.test(c)) return c;
  return '#000000';
}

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
  <div className="space-y-6">
    <div className="space-y-2">
      <Label className="text-sm font-medium">
        Stroke width:{' '}
        <span className="tabular-nums text-foreground">{strokeWidth}px</span>
      </Label>
      <Slider
        value={[strokeWidth]}
        onValueChange={([value]) => setStrokeWidth(value)}
        min={0}
        max={10}
        step={0.5}
        className="py-1"
      />
    </div>

    {strokeWidth > 0 && (
      <div className="space-y-2">
        <Label className="text-sm font-medium">Stroke color</Label>
        <div className="flex gap-2">
          <Input
            type="color"
            value={hexForColorInput(strokeColor)}
            onChange={(e) => setStrokeColor(e.target.value)}
            className="h-11 w-14 shrink-0 cursor-pointer rounded-md border p-1"
            aria-label="Pick stroke color"
          />
          <Input
            type="text"
            value={strokeColor}
            onChange={(e) => {
              const value = e.target.value;
              if (value === '' || /^#[0-9A-Fa-f]{0,6}$/.test(value)) {
                setStrokeColor(value);
              }
            }}
            className="h-11 flex-1 font-mono text-sm"
            placeholder="#000000"
          />
        </div>
      </div>
    )}

    <div className="flex items-center justify-between rounded-lg border border-border/60 bg-muted/30 px-3 py-3">
      <div>
        <Label htmlFor="shadow-toggle" className="text-sm font-medium">
          Drop shadow
        </Label>
        <p className="text-xs text-muted-foreground">SVG feDropShadow</p>
      </div>
      <Switch
        id="shadow-toggle"
        checked={!!shadow}
        onCheckedChange={(checked) => {
          if (checked) {
            setShadow({
              offsetX: 4,
              offsetY: 4,
              blur: 8,
              color: '#000000',
              opacity: 0.45,
            });
          } else {
            setShadow(false);
          }
        }}
      />
    </div>

    {shadow && typeof shadow === 'object' && (
      <div className="space-y-4 rounded-xl border border-border/60 bg-muted/25 p-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label className="text-xs font-medium">
              X: <span className="tabular-nums">{shadow.offsetX}px</span>
            </Label>
            <Slider
              value={[shadow.offsetX]}
              onValueChange={([value]) =>
                setShadow({ ...shadow, offsetX: value })
              }
              min={-20}
              max={20}
              step={1}
              className="py-1"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-xs font-medium">
              Y: <span className="tabular-nums">{shadow.offsetY}px</span>
            </Label>
            <Slider
              value={[shadow.offsetY]}
              onValueChange={([value]) =>
                setShadow({ ...shadow, offsetY: value })
              }
              min={-20}
              max={20}
              step={1}
              className="py-1"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label className="text-xs font-medium">
            Blur: <span className="tabular-nums">{shadow.blur}px</span>
          </Label>
          <Slider
            value={[shadow.blur]}
            onValueChange={([value]) => setShadow({ ...shadow, blur: value })}
            min={0}
            max={30}
            step={1}
            className="py-1"
          />
        </div>

        <div className="space-y-2">
          <Label className="text-sm font-medium">Shadow color</Label>
          <Input
            type="color"
            value={hexForColorInput(shadow.color)}
            onChange={(e) =>
              setShadow({ ...shadow, color: e.target.value })
            }
            className="h-10 w-full max-w-[120px] cursor-pointer rounded-md border p-1"
          />
        </div>

        <div className="space-y-2">
          <Label className="text-xs font-medium">
            Shadow opacity:{' '}
            <span className="tabular-nums">{shadow.opacity}</span>
          </Label>
          <Slider
            value={[shadow.opacity]}
            onValueChange={([value]) =>
              setShadow({ ...shadow, opacity: value })
            }
            min={0}
            max={1}
            step={0.05}
            className="py-1"
          />
        </div>
      </div>
    )}
  </div>
);
