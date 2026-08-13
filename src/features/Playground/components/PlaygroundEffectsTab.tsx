import React from 'react';
import {
  FieldInput,
  FieldLabel,
  FieldSlider,
  FieldSwitch,
} from '@/components/fields';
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
      <FieldLabel>
        Stroke width:{' '}
        <span className="tabular-nums text-foreground">{strokeWidth}px</span>
      </FieldLabel>
      <FieldSlider
        value={strokeWidth}
        onChange={(e) => setStrokeWidth(Number(e.target.value))}
        min={0}
        max={10}
        step={0.5}
      />
    </div>

    {strokeWidth > 0 && (
      <div className="space-y-2">
        <FieldLabel>Stroke color</FieldLabel>
        <div className="flex gap-2">
          <FieldInput
            type="color"
            value={hexForColorInput(strokeColor)}
            onChange={(e) => setStrokeColor(e.target.value)}
            className="h-11 w-14 shrink-0 cursor-pointer p-1"
            aria-label="Pick stroke color"
          />
          <FieldInput
            type="text"
            value={strokeColor}
            onChange={(e) => {
              const value = e.target.value;
              if (value === '' || /^#[0-9A-Fa-f]{0,6}$/.test(value)) {
                setStrokeColor(value);
              }
            }}
            className="h-11 flex-1 font-mono"
            placeholder="#000000"
          />
        </div>
      </div>
    )}

    <div className="flex items-center justify-between rounded-lg border border-border/60 bg-muted/30 px-3 py-3">
      <div>
        <FieldLabel htmlFor="shadow-toggle">Drop shadow</FieldLabel>
        <p className="text-xs text-muted-foreground">SVG feDropShadow</p>
      </div>
      <FieldSwitch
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
            <FieldLabel className="text-xs">
              X: <span className="tabular-nums">{shadow.offsetX}px</span>
            </FieldLabel>
            <FieldSlider
              value={shadow.offsetX}
              onChange={(e) =>
                setShadow({ ...shadow, offsetX: Number(e.target.value) })
              }
              min={-20}
              max={20}
              step={1}
            />
          </div>
          <div className="space-y-2">
            <FieldLabel className="text-xs">
              Y: <span className="tabular-nums">{shadow.offsetY}px</span>
            </FieldLabel>
            <FieldSlider
              value={shadow.offsetY}
              onChange={(e) =>
                setShadow({ ...shadow, offsetY: Number(e.target.value) })
              }
              min={-20}
              max={20}
              step={1}
            />
          </div>
        </div>

        <div className="space-y-2">
          <FieldLabel className="text-xs">
            Blur: <span className="tabular-nums">{shadow.blur}px</span>
          </FieldLabel>
          <FieldSlider
            value={shadow.blur}
            onChange={(e) =>
              setShadow({ ...shadow, blur: Number(e.target.value) })
            }
            min={0}
            max={30}
            step={1}
          />
        </div>

        <div className="space-y-2">
          <FieldLabel>Shadow color</FieldLabel>
          <FieldInput
            type="color"
            value={hexForColorInput(shadow.color)}
            onChange={(e) => setShadow({ ...shadow, color: e.target.value })}
            className="h-10 w-full max-w-[120px] cursor-pointer p-1"
          />
        </div>

        <div className="space-y-2">
          <FieldLabel className="text-xs">
            Shadow opacity: <span className="tabular-nums">{shadow.opacity}</span>
          </FieldLabel>
          <FieldSlider
            value={shadow.opacity}
            onChange={(e) =>
              setShadow({ ...shadow, opacity: Number(e.target.value) })
            }
            min={0}
            max={1}
            step={0.05}
          />
        </div>
      </div>
    )}
  </div>
);
