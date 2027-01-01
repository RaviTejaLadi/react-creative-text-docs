import type {
  PlaygroundGradientConfig,
  PlaygroundShadowConfig,
} from './playground-types';

/** Update first stop — keeps any middle / end stops intact. */
export function setGradientFirstStop(
  gradient: PlaygroundGradientConfig,
  hex: string
): PlaygroundGradientConfig {
  const colors = [...gradient.colors];
  if (colors.length === 0) {
    return { ...gradient, colors: [hex, hex] };
  }
  colors[0] = hex;
  return { ...gradient, colors };
}

/** Update last stop — keeps leading stops intact (multi-stop presets). */
export function setGradientLastStop(
  gradient: PlaygroundGradientConfig,
  hex: string
): PlaygroundGradientConfig {
  const colors = [...gradient.colors];
  if (colors.length === 0) {
    return { ...gradient, colors: [hex, hex] };
  }
  colors[colors.length - 1] = hex;
  return { ...gradient, colors };
}

/** Extracts editable shadow fields from single or array shadow values. */
export function getPrimaryShadow(
  shadow:
    | PlaygroundShadowConfig
    | {
        offsetX?: number;
        offsetY?: number;
        blur?: number;
        color?: string;
        opacity?: number;
      }[]
    | false
): PlaygroundShadowConfig {
  const fallback: PlaygroundShadowConfig = {
    offsetX: 4,
    offsetY: 4,
    blur: 8,
    color: '#000000',
    opacity: 0.45,
  };
  if (!shadow) return fallback;
  if (Array.isArray(shadow)) {
    const first = shadow[0];
    return {
      offsetX: first?.offsetX ?? fallback.offsetX,
      offsetY: first?.offsetY ?? fallback.offsetY,
      blur: first?.blur ?? fallback.blur,
      color: first?.color ?? fallback.color,
      opacity: first?.opacity ?? fallback.opacity,
    };
  }
  return shadow;
}
