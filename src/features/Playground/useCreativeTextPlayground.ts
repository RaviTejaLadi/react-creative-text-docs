import { useMemo, useState, useCallback } from 'react';
import type {
  BackgroundStyle,
  GradientConfig,
  PlaygroundTextProps,
  ShadowConfig,
  SkewConfig,
  StylePreset,
} from './playground-types';
import { STYLE_PRESETS } from './playground-types';

export function useCreativeTextPlayground() {
  const [text, setText] = useState('Creative Text');
  const [fontFamily, setFontFamily] = useState('Poppins');
  const [fontSize, setFontSize] = useState(72);
  const [color, setColor] = useState('#ffffff');
  const [gradient, setGradient] = useState<GradientConfig | null>(null);
  const [strokeWidth, setStrokeWidth] = useState(0);
  const [strokeColor, setStrokeColor] = useState('#000000');
  const [shadow, setShadow] = useState<ShadowConfig | false>(false);
  const [textTransform, setTextTransform] =
    useState<PlaygroundTextProps['textTransform']>('none');
  const [letterSpacing, setLetterSpacing] = useState<string | 'normal'>(
    'normal'
  );
  const [lineHeight, setLineHeight] = useState(1.2);
  const [opacity, setOpacity] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [skew, setSkew] = useState<SkewConfig>({ x: 0, y: 0 });
  const [backgroundStyle, setBackgroundStyle] =
    useState<BackgroundStyle>('dark');
  const [activePresetName, setActivePresetName] = useState<string | null>(null);

  const playgroundProps: PlaygroundTextProps = useMemo(
    () => ({
      children: text,
      fontFamily,
      fontSize,
      color,
      gradient,
      strokeWidth,
      strokeColor,
      shadow,
      textTransform,
      letterSpacing,
      lineHeight,
      opacity,
      rotation,
      skew,
    }),
    [
      text,
      fontFamily,
      fontSize,
      color,
      gradient,
      strokeWidth,
      strokeColor,
      shadow,
      textTransform,
      letterSpacing,
      lineHeight,
      opacity,
      rotation,
      skew,
    ]
  );

  const applyPreset = useCallback((preset: StylePreset): void => {
    const { props } = preset;
    setActivePresetName(preset.name);
    if (props.color !== undefined) setColor(props.color);
    if (props.gradient !== undefined) setGradient(props.gradient ?? null);
    if (props.strokeWidth !== undefined) setStrokeWidth(props.strokeWidth);
    if (props.strokeColor !== undefined) setStrokeColor(props.strokeColor);
    if (props.shadow !== undefined) setShadow(props.shadow ?? false);
    if (props.textTransform !== undefined)
      setTextTransform(props.textTransform);
    if (props.fontFamily !== undefined) setFontFamily(props.fontFamily);
    if (props.fontSize !== undefined) setFontSize(props.fontSize);
    if (props.rotation !== undefined) setRotation(props.rotation);
    if (props.skew !== undefined) setSkew(props.skew);
    if (props.letterSpacing !== undefined)
      setLetterSpacing(props.letterSpacing);
    if (props.lineHeight !== undefined) setLineHeight(props.lineHeight);
    if (props.opacity !== undefined) setOpacity(props.opacity);
  }, []);

  const resetAll = useCallback((): void => {
    setText('Creative Text');
    setFontFamily('Poppins');
    setFontSize(72);
    setColor('#ffffff');
    setGradient(null);
    setStrokeWidth(0);
    setStrokeColor('#000000');
    setShadow(false);
    setTextTransform('none');
    setLetterSpacing('normal');
    setLineHeight(1.2);
    setOpacity(1);
    setRotation(0);
    setSkew({ x: 0, y: 0 });
    setActivePresetName(null);
  }, []);

  const randomizeText = useCallback((): void => {
    const headlines = [
      'Creative Text',
      'Make it pop',
      'Hello World',
      'Kalki UI',
      'Type in motion',
    ];
    const randomPreset =
      STYLE_PRESETS[Math.floor(Math.random() * STYLE_PRESETS.length)];
    applyPreset(randomPreset);
    setText(headlines[Math.floor(Math.random() * headlines.length)]);
    setRotation(Math.random() * 20 - 10);
    setSkew({ x: Math.random() * 10 - 5, y: Math.random() * 10 - 5 });
  }, [applyPreset]);

  return {
    text,
    setText,
    fontFamily,
    setFontFamily,
    fontSize,
    setFontSize,
    color,
    setColor,
    gradient,
    setGradient,
    strokeWidth,
    setStrokeWidth,
    strokeColor,
    setStrokeColor,
    shadow,
    setShadow,
    textTransform,
    setTextTransform,
    letterSpacing,
    setLetterSpacing,
    lineHeight,
    setLineHeight,
    opacity,
    setOpacity,
    rotation,
    setRotation,
    skew,
    setSkew,
    backgroundStyle,
    setBackgroundStyle,
    activePresetName,
    playgroundProps,
    applyPreset,
    resetAll,
    randomizeText,
  };
}
