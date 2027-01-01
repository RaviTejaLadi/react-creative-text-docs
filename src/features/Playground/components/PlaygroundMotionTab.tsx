import React from 'react';
import { Play } from 'lucide-react';
import type { AnimationType } from 'react-creative-text';
import { Button, ButtonIcon, ButtonText } from 'kalki-ui';
import { ControlField, NumberSlider } from './ControlPrimitives';
import { OptionPills } from './OptionPills';

interface PlaygroundMotionTabProps {
  animation: AnimationType;
  setAnimation: (v: AnimationType) => void;
  animationDuration: number;
  setAnimationDuration: (v: number) => void;
  animationDelay: number;
  setAnimationDelay: (v: number) => void;
  onReplay: () => void;
}

const ANIMATION_OPTIONS: Array<{ value: AnimationType; label: string }> = [
  { value: 'none', label: 'None' },
  { value: 'fade', label: 'Fade' },
  { value: 'slide', label: 'Slide' },
  { value: 'pop', label: 'Pop' },
  { value: 'bounce', label: 'Bounce' },
  { value: 'float', label: 'Float' },
  { value: 'glow', label: 'Glow' },
  { value: 'shimmer', label: 'Shimmer' },
];

export const PlaygroundMotionTab: React.FC<PlaygroundMotionTabProps> = ({
  animation,
  setAnimation,
  animationDuration,
  setAnimationDuration,
  animationDelay,
  setAnimationDelay,
  onReplay,
}) => (
  <div className="space-y-5">
    <ControlField
      label="Scoped animation"
      hint="Uses hashed rct_* keyframes that never collide with Tailwind utilities and respect prefers-reduced-motion."
    >
      <OptionPills
        aria-label="Animation type"
        value={animation}
        onChange={(next) => {
          setAnimation(next);
          if (next !== 'none') onReplay();
        }}
        options={ANIMATION_OPTIONS}
      />
    </ControlField>

    <div className="grid min-w-0 gap-x-4 gap-y-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-1">
      <ControlField label="Duration" value={`${animationDuration.toFixed(1)}s`}>
        <NumberSlider
          aria-label="Animation duration"
          value={animationDuration}
          onChange={setAnimationDuration}
          min={0.2}
          max={5}
          step={0.1}
        />
      </ControlField>

      <ControlField label="Delay" value={`${animationDelay.toFixed(1)}s`}>
        <NumberSlider
          aria-label="Animation delay"
          value={animationDelay}
          onChange={setAnimationDelay}
          min={0}
          max={2}
          step={0.1}
        />
      </ControlField>

      <div className="flex items-end">
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={animation === 'none'}
          onClick={onReplay}
        >
          <ButtonIcon>
            <Play aria-hidden="true" />
          </ButtonIcon>
          <ButtonText>Replay animation</ButtonText>
        </Button>
      </div>
    </div>
  </div>
);
