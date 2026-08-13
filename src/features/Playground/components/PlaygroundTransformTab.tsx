import React from 'react';
import { FieldLabel, FieldSlider } from '@/components/fields';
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
      <FieldLabel>
        Rotation:{' '}
        <span className="tabular-nums text-foreground">{rotation}°</span>
      </FieldLabel>
      <FieldSlider
        value={rotation}
        onChange={(e) => setRotation(Number(e.target.value))}
        min={-180}
        max={180}
        step={5}
      />
    </div>

    <div className="space-y-2">
      <FieldLabel>
        Skew X: <span className="tabular-nums text-foreground">{skew.x}°</span>
      </FieldLabel>
      <FieldSlider
        value={skew.x}
        onChange={(e) => setSkew({ ...skew, x: Number(e.target.value) })}
        min={-30}
        max={30}
        step={1}
      />
    </div>

    <div className="space-y-2">
      <FieldLabel>
        Skew Y: <span className="tabular-nums text-foreground">{skew.y}°</span>
      </FieldLabel>
      <FieldSlider
        value={skew.y}
        onChange={(e) => setSkew({ ...skew, y: Number(e.target.value) })}
        min={-30}
        max={30}
        step={1}
      />
    </div>
  </div>
);
