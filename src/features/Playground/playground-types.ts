import type {
  AnimationType,
  DirectionType,
  GradientType,
  ShadowConfig,
  TextAlignType,
  TextDecorationType,
  TextTransformType,
} from 'react-creative-text';

export interface PlaygroundGradientConfig {
  colors: string[];
  type: GradientType;
  direction: DirectionType;
  angle?: number;
  animated: boolean;
}

export interface PlaygroundShadowConfig {
  offsetX: number;
  offsetY: number;
  blur: number;
  color: string;
  opacity: number;
}

export type ShadowPresetMode = 'single' | 'neon' | 'extrude';

export interface SkewConfig {
  x: number;
  y: number;
}

export interface PlaygroundTextProps {
  children: string;
  fontFamily: string;
  fontSize: number;
  fontWeight: number;
  fontStyle: 'normal' | 'italic';
  textAlign: TextAlignType;
  textDecoration: TextDecorationType;
  color: string;
  gradient?: PlaygroundGradientConfig | null;
  strokeWidth: number;
  strokeColor: string;
  shadow: PlaygroundShadowConfig | ShadowConfig[] | false;
  shadowMode: ShadowPresetMode;
  animation: AnimationType;
  animationDuration: number;
  animationDelay: number;
  textTransform: TextTransformType;
  letterSpacing: string | 'normal';
  lineHeight: number;
  opacity: number;
  rotation: number;
  skew: SkewConfig;
  padding: number;
}

export interface StylePreset {
  name: string;
  tag: string;
  props: Partial<PlaygroundTextProps>;
}

export type BackgroundStyle =
  | 'dark'
  | 'light'
  | 'colorful'
  | 'sunset'
  | 'checker';
export type TabValue =
  | 'typography'
  | 'colors'
  | 'effects'
  | 'motion'
  | 'transform';

export const BACKGROUND_CLASSES: Record<BackgroundStyle, string> = {
  dark: 'stage-bg-dark',
  light: 'stage-bg-light',
  colorful: 'stage-bg-aurora',
  sunset: 'stage-bg-sunset',
  checker: 'stage-checker bg-card',
};

export const NEON_SHADOW_STACK = (color: string): ShadowConfig[] => [
  { offsetX: 0, offsetY: 0, blur: 6, color, opacity: 0.95 },
  { offsetX: 0, offsetY: 0, blur: 18, color, opacity: 0.65 },
];

export const EXTRUDE_SHADOW_STACK = (color: string): ShadowConfig[] => [
  { offsetX: 2, offsetY: 2, blur: 0, color, opacity: 1 },
  { offsetX: 4, offsetY: 4, blur: 0, color, opacity: 0.92 },
  { offsetX: 6, offsetY: 6, blur: 0, color, opacity: 0.84 },
  { offsetX: 8, offsetY: 8, blur: 0, color, opacity: 0.76 },
];

export const STYLE_PRESETS: StylePreset[] = [
  {
    name: 'Flowing Aurora',
    tag: 'Animated',
    props: {
      children: 'Creative Text',
      fontFamily: 'Bungee',
      fontSize: 76,
      fontWeight: 400,
      fontStyle: 'normal',
      textAlign: 'center',
      textDecoration: 'none',
      textTransform: 'none',
      gradient: {
        colors: ['#38bdf8', '#818cf8', '#f472b6'],
        type: 'linear',
        direction: 'horizontal',
        angle: 120,
        animated: true,
      },
      strokeWidth: 0,
      shadow: false,
      animation: 'none',
      rotation: 0,
      skew: { x: 0, y: 0 },
    },
  },
  {
    name: 'Neon Glow',
    tag: 'Layered',
    props: {
      children: 'NEON PULSE',
      fontFamily: 'Righteous',
      fontSize: 78,
      fontWeight: 400,
      fontStyle: 'normal',
      color: '#ecfeff',
      strokeWidth: 2,
      strokeColor: '#00e5ff',
      gradient: null,
      shadowMode: 'neon',
      shadow: NEON_SHADOW_STACK('#00e5ff'),
      animation: 'glow',
      animationDuration: 2.2,
      rotation: 0,
      skew: { x: 0, y: 0 },
    },
  },
  {
    name: '3D Extrude',
    tag: 'Layered',
    props: {
      children: 'BOLD 3D',
      fontFamily: 'Anton',
      fontSize: 88,
      fontWeight: 400,
      fontStyle: 'normal',
      color: '#fef08a',
      strokeWidth: 2,
      strokeColor: '#1e1b4b',
      gradient: null,
      shadowMode: 'extrude',
      shadow: EXTRUDE_SHADOW_STACK('#1e1b4b'),
      animation: 'pop',
      rotation: -4,
      skew: { x: -6, y: 0 },
    },
  },
  {
    name: 'Multi-line Poster',
    tag: 'Multi-line',
    props: {
      children: 'Design\nWith Soul',
      fontFamily: 'Poppins',
      fontSize: 64,
      fontWeight: 800,
      fontStyle: 'normal',
      textAlign: 'left',
      lineHeight: 1.12,
      gradient: {
        colors: ['#38bdf8', '#6366f1', '#c084fc'],
        type: 'linear',
        direction: 'diagonal',
        angle: 135,
        animated: false,
      },
      strokeWidth: 0,
      shadow: {
        offsetX: 0,
        offsetY: 6,
        blur: 16,
        color: '#000000',
        opacity: 0.45,
      },
      shadowMode: 'single',
      animation: 'slide',
      rotation: 0,
      skew: { x: 0, y: 0 },
    },
  },
  {
    name: 'Radial Pulse',
    tag: 'Radial',
    props: {
      children: 'COSMIC',
      fontFamily: 'Orbitron',
      fontSize: 78,
      fontWeight: 700,
      fontStyle: 'normal',
      gradient: {
        colors: ['#ffffff', '#38bdf8', '#6366f1'],
        type: 'radial',
        direction: 'horizontal',
        animated: true,
      },
      strokeWidth: 1.5,
      strokeColor: '#0ea5e9',
      shadow: NEON_SHADOW_STACK('#38bdf8'),
      shadowMode: 'neon',
      animation: 'float',
      rotation: 0,
      skew: { x: 0, y: 0 },
    },
  },
  {
    name: 'Fire Gradient',
    tag: 'Bold',
    props: {
      children: 'FIRE',
      fontFamily: 'Fredoka One',
      fontSize: 88,
      fontWeight: 400,
      fontStyle: 'normal',
      gradient: {
        colors: ['#ff6b35', '#f7931e', '#ffcc02'],
        type: 'linear',
        direction: 'vertical',
        animated: false,
      },
      strokeWidth: 4,
      strokeColor: '#7f1d1d',
      shadow: false,
      animation: 'none',
      rotation: 0,
      skew: { x: 0, y: 0 },
    },
  },
  {
    name: 'Gold Luxury',
    tag: 'Italic',
    props: {
      children: 'Elegance',
      fontFamily: 'Playfair Display',
      fontSize: 82,
      fontWeight: 700,
      fontStyle: 'italic',
      gradient: {
        colors: ['#fef08a', '#f59e0b', '#b45309'],
        type: 'linear',
        direction: 'vertical',
        animated: false,
      },
      strokeWidth: 1,
      strokeColor: '#78350f',
      shadow: {
        offsetX: 0,
        offsetY: 4,
        blur: 10,
        color: '#000000',
        opacity: 0.45,
      },
      shadowMode: 'single',
      animation: 'shimmer',
      rotation: 0,
      skew: { x: 0, y: 0 },
    },
  },
  {
    name: 'Rainbow Script',
    tag: 'Creative',
    props: {
      children: 'Dream Big',
      fontFamily: 'Dancing Script',
      fontSize: 86,
      fontWeight: 700,
      fontStyle: 'normal',
      gradient: {
        colors: [
          '#f43f5e',
          '#fb923c',
          '#facc15',
          '#4ade80',
          '#38bdf8',
          '#a855f7',
        ],
        type: 'linear',
        direction: 'horizontal',
        animated: true,
      },
      strokeWidth: 0,
      shadow: false,
      animation: 'float',
      rotation: 0,
      skew: { x: 0, y: 0 },
    },
  },
];
