import type { GradientConfig } from './playground-types';

/** Update first stop — keeps any middle / end stops intact. */
export function setGradientFirstStop(
  gradient: GradientConfig,
  hex: string
): GradientConfig {
  const colors = [...gradient.colors];
  if (colors.length === 0) {
    return { ...gradient, colors: [hex, hex] };
  }
  colors[0] = hex;
  return { ...gradient, colors };
}

/** Update last stop — keeps leading stops intact (multi-stop presets). */
export function setGradientLastStop(
  gradient: GradientConfig,
  hex: string
): GradientConfig {
  const colors = [...gradient.colors];
  if (colors.length === 0) {
    return { ...gradient, colors: [hex, hex] };
  }
  colors[colors.length - 1] = hex;
  return { ...gradient, colors };
}
