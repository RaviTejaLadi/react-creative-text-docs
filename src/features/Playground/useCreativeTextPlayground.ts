import { useMemo, useState, useCallback } from 'react';
import type {
  AnimationType,
  ShadowConfig,
  TextAlignType,
  TextDecorationType,
  TextTransformType,
} from 'react-creative-text';
import type {
  BackgroundStyle,
  PlaygroundGradientConfig,
  PlaygroundShadowConfig,
  PlaygroundTextProps,
  ShadowPresetMode,
  SkewConfig,
  StylePreset,
} from './playground-types';
import { STYLE_PRESETS } from './playground-types';

const INITIAL_PRESET = STYLE_PRESETS[0];

export function useCreativeTextPlayground() {
  const [text, setText] = useState(
    INITIAL_PRESET.props.children ?? 'Creative Text'
  );
  const [fontFamily, setFontFamily] = useState(
    INITIAL_PRESET.props.fontFamily ?? 'Bungee'
  );
  const [fontSize, setFontSize] = useState(INITIAL_PRESET.props.fontSize ?? 76);
  const [fontWeight, setFontWeight] = useState(
    INITIAL_PRESET.props.fontWeight ?? 400
  );
  const [fontStyle, setFontStyle] = useState<'normal' | 'italic'>(
    INITIAL_PRESET.props.fontStyle ?? 'normal'
  );
  const [textAlign, setTextAlign] = useState<TextAlignType>(
    INITIAL_PRESET.props.textAlign ?? 'center'
  );
  const [textDecoration, setTextDecoration] = useState<TextDecorationType>(
    INITIAL_PRESET.props.textDecoration ?? 'none'
  );
  const [color, setColor] = useState(INITIAL_PRESET.props.color ?? '#ffffff');
  const [gradient, setGradient] = useState<PlaygroundGradientConfig | null>(
    INITIAL_PRESET.props.gradient ?? null
  );
  const [strokeWidth, setStrokeWidth] = useState(
    INITIAL_PRESET.props.strokeWidth ?? 0
  );
  const [strokeColor, setStrokeColor] = useState(
    INITIAL_PRESET.props.strokeColor ?? '#000000'
  );
  const [shadow, setShadow] = useState<
    PlaygroundShadowConfig | ShadowConfig[] | false
  >(INITIAL_PRESET.props.shadow ?? false);
  const [shadowMode, setShadowMode] = useState<ShadowPresetMode>(
    INITIAL_PRESET.props.shadowMode ?? 'single'
  );
  const [animation, setAnimation] = useState<AnimationType>(
    INITIAL_PRESET.props.animation ?? 'none'
  );
  const [animationDuration, setAnimationDuration] = useState(
    INITIAL_PRESET.props.animationDuration ?? 1.2
  );
  const [animationDelay, setAnimationDelay] = useState(
    INITIAL_PRESET.props.animationDelay ?? 0
  );
  const [animationKey, setAnimationKey] = useState(0);
  const [textTransform, setTextTransform] = useState<TextTransformType>(
    INITIAL_PRESET.props.textTransform ?? 'none'
  );
  const [letterSpacing, setLetterSpacing] = useState<string | 'normal'>(
    'normal'
  );
  const [lineHeight, setLineHeight] = useState(1.2);
  const [opacity, setOpacity] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [skew, setSkew] = useState<SkewConfig>({ x: 0, y: 0 });
  const [padding, setPadding] = useState(0);
  const [backgroundStyle, setBackgroundStyle] =
    useState<BackgroundStyle>('dark');
  const [activePresetName, setActivePresetName] = useState<string | null>(
    INITIAL_PRESET.name
  );

  const playgroundProps: PlaygroundTextProps = useMemo(
    () => ({
      children: text,
      fontFamily,
      fontSize,
      fontWeight,
      fontStyle,
      textAlign,
      textDecoration,
      color,
      gradient,
      strokeWidth,
      strokeColor,
      shadow,
      shadowMode,
      animation,
      animationDuration,
      animationDelay,
      textTransform,
      letterSpacing,
      lineHeight,
      opacity,
      rotation,
      skew,
      padding,
    }),
    [
      text,
      fontFamily,
      fontSize,
      fontWeight,
      fontStyle,
      textAlign,
      textDecoration,
      color,
      gradient,
      strokeWidth,
      strokeColor,
      shadow,
      shadowMode,
      animation,
      animationDuration,
      animationDelay,
      textTransform,
      letterSpacing,
      lineHeight,
      opacity,
      rotation,
      skew,
      padding,
    ]
  );

  const applyPreset = useCallback((preset: StylePreset): void => {
    const { props } = preset;
    setActivePresetName(preset.name);
    if (props.children !== undefined) setText(props.children);
    if (props.color !== undefined) setColor(props.color);
    if (props.gradient !== undefined) setGradient(props.gradient ?? null);
    if (props.strokeWidth !== undefined) setStrokeWidth(props.strokeWidth);
    if (props.strokeColor !== undefined) setStrokeColor(props.strokeColor);
    if (props.shadow !== undefined) setShadow(props.shadow ?? false);
    if (props.shadowMode !== undefined) setShadowMode(props.shadowMode);
    if (props.animation !== undefined) {
      setAnimation(props.animation);
      setAnimationKey((k) => k + 1);
    }
    if (props.animationDuration !== undefined) {
      setAnimationDuration(props.animationDuration);
    }
    if (props.animationDelay !== undefined)
      setAnimationDelay(props.animationDelay);
    if (props.textTransform !== undefined)
      setTextTransform(props.textTransform);
    if (props.textAlign !== undefined) setTextAlign(props.textAlign);
    if (props.textDecoration !== undefined)
      setTextDecoration(props.textDecoration);
    if (props.fontFamily !== undefined) setFontFamily(props.fontFamily);
    if (props.fontSize !== undefined) setFontSize(props.fontSize);
    if (props.fontWeight !== undefined) setFontWeight(props.fontWeight);
    if (props.fontStyle !== undefined) setFontStyle(props.fontStyle);
    if (props.rotation !== undefined) setRotation(props.rotation);
    if (props.skew !== undefined) setSkew(props.skew);
    if (props.letterSpacing !== undefined)
      setLetterSpacing(props.letterSpacing);
    if (props.lineHeight !== undefined) setLineHeight(props.lineHeight);
    if (props.opacity !== undefined) setOpacity(props.opacity);
    if (props.padding !== undefined) setPadding(props.padding);
  }, []);

  const resetAll = useCallback((): void => {
    applyPreset(INITIAL_PRESET);
    setText('Creative Text');
    setLetterSpacing('normal');
    setLineHeight(1.2);
    setOpacity(1);
    setPadding(0);
    setRotation(0);
    setSkew({ x: 0, y: 0 });
    setAnimationDuration(1.2);
    setAnimationDelay(0);
  }, [applyPreset]);

  const randomizeText = useCallback((): void => {
    const headlines = [
      'Creative Text',
      'Design\nWith Soul',
      'Hello World',
      'Kalki UI',
      'Type in Motion',
      'Ship Bold UI',
    ];
    const randomPreset =
      STYLE_PRESETS[Math.floor(Math.random() * STYLE_PRESETS.length)];
    applyPreset(randomPreset);
    setText(headlines[Math.floor(Math.random() * headlines.length)]);
  }, [applyPreset]);

  const replayAnimation = useCallback(() => {
    setAnimationKey((k) => k + 1);
  }, []);

  return {
    text,
    setText,
    fontFamily,
    setFontFamily,
    fontSize,
    setFontSize,
    fontWeight,
    setFontWeight,
    fontStyle,
    setFontStyle,
    textAlign,
    setTextAlign,
    textDecoration,
    setTextDecoration,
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
    shadowMode,
    setShadowMode,
    animation,
    setAnimation,
    animationDuration,
    setAnimationDuration,
    animationDelay,
    setAnimationDelay,
    animationKey,
    replayAnimation,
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
    padding,
    setPadding,
    backgroundStyle,
    setBackgroundStyle,
    activePresetName,
    playgroundProps,
    applyPreset,
    resetAll,
    randomizeText,
  };
}
