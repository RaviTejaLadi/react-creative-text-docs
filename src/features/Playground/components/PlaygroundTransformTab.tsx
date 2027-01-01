import React from 'react';
import { RotateCcw } from 'lucide-react';
import { Button, ButtonIcon, ButtonText } from 'kalki-ui';
import { ControlField, NumberSlider } from './ControlPrimitives';
import type { SkewConfig } from '../playground-types';

interface PlaygroundTransformTabProps {
  rotation: number;
  setRotation: (v: number) => void;
  skew: SkewConfig;
  setSkew: (v: SkewConfig) => void;
  padding: number;
  setPadding: (v: number) => void;
}

export const PlaygroundTransformTab: React.FC<PlaygroundTransformTabProps> = ({
  rotation,
  setRotation,
  skew,
  setSkew,
  padding,
  setPadding,
}) => {
  const untouched =
    rotation === 0 && skew.x === 0 && skew.y === 0 && padding === 0;

  return (
    <div className="min-w-0 space-y-5">
      <div className="grid min-w-0 gap-x-4 gap-y-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-1">
        <ControlField
          label="Rotation"
          value={`${Math.round(rotation)}°`}
          hint="Auto-expands viewBox to prevent clipping"
        >
          <NumberSlider
            aria-label="Rotation"
            value={rotation}
            onChange={setRotation}
            min={-180}
            max={180}
            step={5}
          />
        </ControlField>

        <ControlField label="Skew X" value={`${Math.round(skew.x)}°`}>
          <NumberSlider
            aria-label="Skew X"
            value={skew.x}
            onChange={(x) => setSkew({ ...skew, x })}
            min={-30}
            max={30}
            step={1}
          />
        </ControlField>

        <ControlField label="Skew Y" value={`${Math.round(skew.y)}°`}>
          <NumberSlider
            aria-label="Skew Y"
            value={skew.y}
            onChange={(y) => setSkew({ ...skew, y })}
            min={-30}
            max={30}
            step={1}
          />
        </ControlField>

        <ControlField label="Extra Padding" value={`${padding}px`}>
          <NumberSlider
            aria-label="Extra padding"
            value={padding}
            onChange={setPadding}
            min={0}
            max={40}
            step={2}
          />
        </ControlField>
      </div>

      <Button
        type="button"
        variant="outline"
        size="sm"
        disabled={untouched}
        onClick={() => {
          setRotation(0);
          setSkew({ x: 0, y: 0 });
          setPadding(0);
        }}
      >
        <ButtonIcon>
          <RotateCcw aria-hidden="true" />
        </ButtonIcon>
        <ButtonText>Reset transforms</ButtonText>
      </Button>
    </div>
  );
};
