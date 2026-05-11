import React from 'react';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import type { SkewConfig } from '../playground-types';

interface PlaygroundTransformTabProps {
  rotation: number;
  setRotation: (v: number) => void;
  skew: SkewConfig;
  setSkew: (v: SkewConfig) => void;
}

export const PlaygroundTransformTab: React.FC<PlaygroundTransformTabProps> = ({
  rotation,
  setRotation,
  skew,
  setSkew,
}) => (
  <div className="space-y-6">
    <div className="space-y-2">
      <Label className="text-sm font-medium">
        Rotation:{' '}
        <span className="tabular-nums text-foreground">{rotation}°</span>
      </Label>
      <Slider
        value={[rotation]}
        onValueChange={([value]) => setRotation(value)}
        min={-180}
        max={180}
        step={5}
        className="py-1"
      />
    </div>

    <div className="space-y-2">
      <Label className="text-sm font-medium">
        Skew X: <span className="tabular-nums text-foreground">{skew.x}°</span>
      </Label>
      <Slider
        value={[skew.x]}
        onValueChange={([value]) => setSkew({ ...skew, x: value })}
        min={-30}
        max={30}
        step={1}
        className="py-1"
      />
    </div>

    <div className="space-y-2">
      <Label className="text-sm font-medium">
        Skew Y: <span className="tabular-nums text-foreground">{skew.y}°</span>
      </Label>
      <Slider
        value={[skew.y]}
        onValueChange={([value]) => setSkew({ ...skew, y: value })}
        min={-30}
        max={30}
        step={1}
        className="py-1"
      />
    </div>
  </div>
);
