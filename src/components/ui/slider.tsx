import * as React from 'react';
import * as SliderPrimitive from '@radix-ui/react-slider';
import { cn } from '@/lib/utils';

function getThumbCount(
  value: readonly number[] | undefined,
  defaultValue: readonly number[] | undefined
) {
  if (Array.isArray(value)) return Math.max(value.length, 1);
  if (Array.isArray(defaultValue)) return Math.max(defaultValue.length, 1);
  return 1;
}

const Slider = React.forwardRef<
  React.ElementRef<typeof SliderPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root>
>(({ className, ...props }, ref) => {
  const thumbCount = getThumbCount(props.value, props.defaultValue);

  return (
    <SliderPrimitive.Root
      ref={ref}
      className={cn(
        'group relative flex w-full cursor-pointer touch-none select-none items-center py-2.5 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50',
        className
      )}
      {...props}
    >
      <SliderPrimitive.Track className="relative h-2 w-full grow overflow-hidden rounded-full bg-muted ring-1 ring-inset ring-border/60">
        <SliderPrimitive.Range className="absolute h-full rounded-full bg-gradient-to-r from-primary/70 to-primary" />
      </SliderPrimitive.Track>
      {Array.from({ length: thumbCount }).map((_, index) => (
        <SliderPrimitive.Thumb
          key={index}
          className="relative block h-4 w-4 cursor-grab rounded-full border-2 border-primary bg-background shadow-md outline-none ring-primary/25 transition-[box-shadow,transform] duration-150 before:absolute before:-inset-2.5 before:rounded-full before:content-[''] hover:scale-110 hover:ring-4 focus-visible:scale-110 focus-visible:ring-4 active:scale-95 active:cursor-grabbing data-[disabled]:pointer-events-none"
        />
      ))}
    </SliderPrimitive.Root>
  );
});
Slider.displayName = SliderPrimitive.Root.displayName;

export { Slider };
