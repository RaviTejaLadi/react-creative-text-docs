export interface GradientConfig {
  colors: string[];
  direction: 'horizontal' | 'vertical' | 'diagonal';
}

export interface ShadowConfig {
  offsetX: number;
  offsetY: number;
  blur: number;
  color: string;
  opacity: number;
}

export interface SkewConfig {
  x: number;
  y: number;
}

export interface PlaygroundTextProps {
  children: string;
  fontFamily: string;
  fontSize: number;
  color: string;
  gradient?: GradientConfig | null;
  strokeWidth: number;
  strokeColor: string;
  shadow: ShadowConfig | false;
  textTransform: 'none' | 'uppercase' | 'lowercase' | 'capitalize';
  letterSpacing: string | 'normal';
  lineHeight: number;
  opacity: number;
  rotation: number;
  skew: SkewConfig;
}

export interface StylePreset {
  name: string;
  props: Partial<PlaygroundTextProps>;
}

export type BackgroundStyle = 'dark' | 'light' | 'colorful' | 'sunset';
export type TabValue = 'typography' | 'colors' | 'effects' | 'transform';

export const BACKGROUND_CLASSES: Record<BackgroundStyle, string> = {
  dark: 'bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950',
  light: 'bg-gradient-to-br from-slate-100 via-white to-slate-100',
  colorful:
    'bg-gradient-to-br from-violet-950 via-indigo-900 to-fuchsia-950',
  sunset: 'bg-gradient-to-br from-orange-500 via-rose-600 to-amber-500',
};

export const STYLE_PRESETS: StylePreset[] = [
  {
    name: 'Neon Glow',
    props: {
      color: '#00ffff',
      strokeWidth: 2,
      strokeColor: '#ffffff',
      shadow: {
        offsetX: 0,
        offsetY: 0,
        blur: 20,
        color: '#00ffff',
        opacity: 0.8,
      },
      fontFamily: 'Righteous',
      gradient: null,
    },
  },
  {
    name: 'Fire Gradient',
    props: {
      gradient: {
        colors: ['#ff6b35', '#f7931e', '#ffcc02'],
        direction: 'horizontal',
      },
      strokeWidth: 3,
      strokeColor: '#8b0000',
      fontFamily: 'Fredoka One',
      color: '#ffffff',
      shadow: false,
    },
  },
  {
    name: 'Ice Crystal',
    props: {
      color: '#87ceeb',
      strokeWidth: 2,
      strokeColor: '#ffffff',
      shadow: {
        offsetX: 2,
        offsetY: 2,
        blur: 10,
        color: '#4169e1',
        opacity: 0.6,
      },
      fontFamily: 'Comfortaa',
      gradient: null,
    },
  },
  {
    name: 'Gold Luxury',
    props: {
      gradient: {
        colors: ['#ffd700', '#ffb347', '#daa520'],
        direction: 'vertical',
      },
      strokeWidth: 1,
      strokeColor: '#8b7355',
      fontFamily: 'Playfair Display',
      color: '#ffffff',
      shadow: false,
    },
  },
  {
    name: 'Cyberpunk',
    props: {
      color: '#ff00ff',
      strokeWidth: 2,
      strokeColor: '#00ffff',
      shadow: {
        offsetX: 0,
        offsetY: 0,
        blur: 15,
        color: '#ff00ff',
        opacity: 0.7,
      },
      fontFamily: 'Orbitron',
      gradient: null,
    },
  },
  {
    name: 'Rainbow',
    props: {
      gradient: {
        colors: [
          '#ff0000',
          '#ff7f00',
          '#ffff00',
          '#00ff00',
          '#0000ff',
          '#4b0082',
          '#9400d3',
        ],
        direction: 'horizontal',
      },
      strokeWidth: 0,
      fontFamily: 'Dancing Script',
      fontSize: 80,
      color: '#ffffff',
      shadow: false,
    },
  },
];
