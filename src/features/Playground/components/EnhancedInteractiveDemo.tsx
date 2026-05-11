import React, { useState } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Type,
  Palette,
  Sparkles,
  Move3D,
  Copy,
  Download,
  RotateCcw,
  Shuffle,
} from 'lucide-react';
import { CreativeText } from 'react-creative-text';
import { googleFontFamilies } from '@/components/googleFontFamilies';

// Types
interface GradientConfig {
  colors: string[];
  direction: 'horizontal' | 'vertical' | 'diagonal';
}

interface ShadowConfig {
  offsetX: number;
  offsetY: number;
  blur: number;
  color: string;
  opacity: number;
}

interface SkewConfig {
  x: number;
  y: number;
}

interface CreativeTextProps {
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

interface StylePreset {
  name: string;
  props: Partial<CreativeTextProps>;
}

type BackgroundStyle = 'dark' | 'light' | 'colorful' | 'sunset';
type TabValue = 'typography' | 'colors' | 'effects' | 'transform';

const presets: StylePreset[] = [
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

const CreativeTextPlayground: React.FC = () => {
  const [text, setText] = useState<string>('Creative Text');
  const [fontFamily, setFontFamily] = useState<string>('Poppins');
  const [fontSize, setFontSize] = useState<number>(72);
  const [color, setColor] = useState<string>('#ffffff');
  const [gradient, setGradient] = useState<GradientConfig | null>(null);
  const [strokeWidth, setStrokeWidth] = useState<number>(0);
  const [strokeColor, setStrokeColor] = useState<string>('#000000');
  const [shadow, setShadow] = useState<ShadowConfig | false>(false);
  const [textTransform, setTextTransform] =
    useState<CreativeTextProps['textTransform']>('none');
  const [letterSpacing, setLetterSpacing] = useState<string | 'normal'>(
    'normal'
  );
  const [lineHeight, setLineHeight] = useState<number>(1.2);
  const [opacity, setOpacity] = useState<number>(1);
  const [rotation, setRotation] = useState<number>(0);
  const [skew, setSkew] = useState<SkewConfig>({ x: 0, y: 0 });
  const [activeTab, setActiveTab] = useState<TabValue>('typography');
  const [backgroundStyle, setBackgroundStyle] =
    useState<BackgroundStyle>('dark');

  const backgrounds: Record<BackgroundStyle, string> = {
    dark: 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900',
    light: 'bg-gradient-to-br from-gray-100 via-white to-gray-100',
    colorful: 'bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900',
    sunset: 'bg-gradient-to-br from-orange-400 via-red-500 to-pink-500',
  };

  const textProps: CreativeTextProps = {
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
  };

  const applyPreset = (preset: StylePreset): void => {
    const { props } = preset;
    if (props.color) setColor(props.color);
    if (props.gradient !== undefined) setGradient(props.gradient || null);
    if (props.strokeWidth !== undefined) setStrokeWidth(props.strokeWidth);
    if (props.strokeColor) setStrokeColor(props.strokeColor);
    if (props.shadow !== undefined) setShadow(props.shadow || false);
    if (props.textTransform) setTextTransform(props.textTransform);
    if (props.fontFamily) setFontFamily(props.fontFamily);
    if (props.fontSize) setFontSize(props.fontSize);
    if (props.rotation !== undefined) setRotation(props.rotation || 0);
    if (props.skew) setSkew(props.skew);
  };

  const resetAll = (): void => {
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
  };

  const randomizeText = (): void => {
    const randomPreset = presets[Math.floor(Math.random() * presets.length)];
    applyPreset(randomPreset);
    setRotation(Math.random() * 20 - 10);
    setSkew({ x: Math.random() * 10 - 5, y: Math.random() * 10 - 5 });
  };

  const handleTextAreaChange = (
    e: React.ChangeEvent<HTMLTextAreaElement>
  ): void => {
    setText(e.target.value);
  };

  const handleColorChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setColor(e.target.value);
  };

  const handleColorTextChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ): void => {
    const value = e.target.value;
    if (value.match(/^#[0-9A-Fa-f]{0,6}$/)) {
      setColor(value);
    }
  };

  const handleStrokeColorChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ): void => {
    setStrokeColor(e.target.value);
  };

  const handleStrokeColorTextChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ): void => {
    const value = e.target.value;
    if (value.match(/^#[0-9A-Fa-f]{0,6}$/)) {
      setStrokeColor(value);
    }
  };

  return (
    <div className="min-h-screen m-3 rounded-md ">
      <div className="container mx-auto max-w-6xl px-4 py-8">
        {/* Header + quick actions */}
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium uppercase tracking-wide text-primary">
              <Sparkles className="h-3 w-3" />
              Live playground
            </div>
            <h1 className="text-balance text-2xl font-semibold tracking-tight md:text-3xl">
              Creative Text Playground
            </h1>
            <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
              Design expressive display headlines with gradients, strokes,
              shadows and transforms. Tweak the controls on the left and see
              your text update instantly on the right.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            <Button variant="outline" size="sm" onClick={resetAll}>
              <RotateCcw className="mr-2 h-4 w-4" />
              Reset to defaults
            </Button>
            <Button variant="outline" size="sm" onClick={randomizeText}>
              <Shuffle className="mr-2 h-4 w-4" />
              Surprise me
            </Button>
          </div>
        </div>

        {/* Style Presets */}
        <Card className="mb-6 border-border/60 bg-background/80 backdrop-blur">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              Style Presets
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {presets.map((preset, idx) => (
                <Badge
                  key={idx}
                  variant="secondary"
                  className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                  onClick={() => applyPreset(preset)}
                >
                  {preset.name}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6 lg:grid-cols-5">
          {/* Controls Panel */}
          <div className="lg:col-span-2 space-y-6">
            {/* Text Input */}
            <Card className="border-border/60 bg-background/80 backdrop-blur">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Type className="w-5 h-5" />
                  Text Content
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Textarea
                  value={text}
                  onChange={handleTextAreaChange}
                  placeholder="Enter your creative text..."
                  className="min-h-[80px] text-lg"
                />
              </CardContent>
            </Card>

            {/* Controls Tabs */}
            <Card className="border-border/60 bg-background/80 backdrop-blur">
              <CardContent className="p-0">
                <Tabs
                  value={activeTab}
                  onValueChange={(value) => setActiveTab(value as TabValue)}
                >
                  <TabsList className="grid w-full grid-cols-4 rounded-t-lg border-b bg-muted/40">
                    <TabsTrigger
                      value="typography"
                      className="flex items-center justify-center gap-1 py-2 text-xs sm:text-sm data-[state=active]:bg-background data-[state=active]:text-foreground"
                    >
                      <Type className="w-4 h-4" />
                      <span className="hidden sm:inline">Type</span>
                    </TabsTrigger>
                    <TabsTrigger
                      value="colors"
                      className="flex items-center justify-center gap-1 py-2 text-xs sm:text-sm data-[state=active]:bg-background data-[state=active]:text-foreground"
                    >
                      <Palette className="w-4 h-4" />
                      <span className="hidden sm:inline">Colors</span>
                    </TabsTrigger>
                    <TabsTrigger
                      value="effects"
                      className="flex items-center justify-center gap-1 py-2 text-xs sm:text-sm data-[state=active]:bg-background data-[state=active]:text-foreground"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span className="hidden sm:inline">Effects</span>
                    </TabsTrigger>
                    <TabsTrigger
                      value="transform"
                      className="flex items-center justify-center gap-1 py-2 text-xs sm:text-sm data-[state=active]:bg-background data-[state=active]:text-foreground"
                    >
                      <Move3D className="w-4 h-4" />
                      <span className="hidden sm:inline">Transform</span>
                    </TabsTrigger>
                  </TabsList>

                  <div className="p-6">
                    {/* Typography Tab */}
                    <TabsContent value="typography" className="mt-0 space-y-6">
                      <div>
                        <Label className="mb-2 block">Font Family</Label>
                        <Select
                          value={fontFamily}
                          onValueChange={setFontFamily}
                        >
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Select font" />
                          </SelectTrigger>
                          <SelectContent>
                            {googleFontFamilies.map((font) => (
                              <SelectItem key={font} value={font}>
                                {font}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label className="mb-2 block">
                          Font Size: {fontSize}px
                        </Label>
                        <Slider
                          value={[fontSize]}
                          onValueChange={([value]) => setFontSize(value)}
                          min={16}
                          max={200}
                          step={2}
                          className="py-2"
                        />
                      </div>

                      <div>
                        <Label className="mb-2 block">Text Transform</Label>
                        <Select
                          value={textTransform}
                          onValueChange={(v) =>
                            setTextTransform(
                              v as CreativeTextProps['textTransform']
                            )
                          }
                        >
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Select transform" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="none">None</SelectItem>
                            <SelectItem value="uppercase">UPPERCASE</SelectItem>
                            <SelectItem value="lowercase">lowercase</SelectItem>
                            <SelectItem value="capitalize">
                              Capitalize
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label className="mb-2 block">
                          Letter Spacing:{' '}
                          {letterSpacing === 'normal'
                            ? 'Normal'
                            : letterSpacing}
                        </Label>
                        <Slider
                          value={[
                            letterSpacing === 'normal'
                              ? 0
                              : parseInt(letterSpacing),
                          ]}
                          onValueChange={([value]) =>
                            setLetterSpacing(
                              value === 0 ? 'normal' : `${value}px`
                            )
                          }
                          min={-3}
                          max={20}
                          step={1}
                          className="py-2"
                        />
                      </div>

                      <div>
                        <Label className="mb-2 block">
                          Line Height: {lineHeight}
                        </Label>
                        <Slider
                          value={[lineHeight]}
                          onValueChange={([value]) => setLineHeight(value)}
                          min={0.8}
                          max={2.5}
                          step={0.1}
                          className="py-2"
                        />
                      </div>
                    </TabsContent>

                    {/* Colors Tab */}
                    <TabsContent value="colors" className="mt-0 space-y-6">
                      <div>
                        <Label className="mb-2 block">Text Color</Label>
                        <div className="flex gap-2">
                          <Input
                            type="color"
                            value={color}
                            onChange={handleColorChange}
                            className="w-12 h-10 rounded border cursor-pointer p-1"
                          />
                          <Input
                            type="text"
                            value={color}
                            onChange={handleColorTextChange}
                            className="flex-1 font-mono text-sm"
                            placeholder="#ffffff"
                          />
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <Label>Use Gradient</Label>
                        <Switch
                          checked={!!gradient}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setGradient({
                                colors: ['#ff6b35', '#f7931e'],
                                direction: 'horizontal',
                              });
                            } else {
                              setGradient(null);
                            }
                          }}
                        />
                      </div>

                      {gradient && (
                        <div className="space-y-4 p-4 border rounded-lg bg-muted/50">
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <Label className="mb-1 block">Color 1</Label>
                              <Input
                                type="color"
                                value={gradient.colors[0]}
                                onChange={(e) =>
                                  setGradient({
                                    ...gradient,
                                    colors: [
                                      e.target.value,
                                      gradient.colors[1],
                                    ],
                                  })
                                }
                                className="w-full h-8 rounded border cursor-pointer p-1"
                              />
                            </div>
                            <div>
                              <Label className="mb-1 block">Color 2</Label>
                              <Input
                                type="color"
                                value={gradient.colors[1]}
                                onChange={(e) =>
                                  setGradient({
                                    ...gradient,
                                    colors: [
                                      gradient.colors[0],
                                      e.target.value,
                                    ],
                                  })
                                }
                                className="w-full h-8 rounded border cursor-pointer p-1"
                              />
                            </div>
                          </div>

                          <div>
                            <Label className="mb-2 block">Direction</Label>
                            <Select
                              value={gradient.direction}
                              onValueChange={(value) =>
                                setGradient({
                                  ...gradient,
                                  direction:
                                    value as GradientConfig['direction'],
                                })
                              }
                            >
                              <SelectTrigger className="w-full">
                                <SelectValue placeholder="Direction" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="horizontal">
                                  Horizontal
                                </SelectItem>
                                <SelectItem value="vertical">
                                  Vertical
                                </SelectItem>
                                <SelectItem value="diagonal">
                                  Diagonal
                                </SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                      )}

                      <div>
                        <Label className="mb-2 block">
                          Opacity: {Math.round(opacity * 100)}%
                        </Label>
                        <Slider
                          value={[opacity]}
                          onValueChange={([value]) => setOpacity(value)}
                          min={0.1}
                          max={1}
                          step={0.05}
                          className="py-2"
                        />
                      </div>
                    </TabsContent>

                    {/* Effects Tab */}
                    <TabsContent value="effects" className="mt-0 space-y-6">
                      <div>
                        <Label className="mb-2 block">
                          Stroke Width: {strokeWidth}px
                        </Label>
                        <Slider
                          value={[strokeWidth]}
                          onValueChange={([value]) => setStrokeWidth(value)}
                          min={0}
                          max={10}
                          step={0.5}
                          className="py-2"
                        />
                      </div>

                      {strokeWidth > 0 && (
                        <div>
                          <Label className="mb-2 block">Stroke Color</Label>
                          <div className="flex gap-2">
                            <Input
                              type="color"
                              value={strokeColor}
                              onChange={handleStrokeColorChange}
                              className="w-12 h-10 rounded border cursor-pointer p-1"
                            />
                            <Input
                              type="text"
                              value={strokeColor}
                              onChange={handleStrokeColorTextChange}
                              className="flex-1 font-mono text-sm"
                              placeholder="#000000"
                            />
                          </div>
                        </div>
                      )}

                      <div className="flex items-center justify-between">
                        <Label>Drop Shadow</Label>
                        <Switch
                          checked={!!shadow}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setShadow({
                                offsetX: 4,
                                offsetY: 4,
                                blur: 8,
                                color: 'rgba(0,0,0,0.5)',
                                opacity: 1,
                              });
                            } else {
                              setShadow(false);
                            }
                          }}
                        />
                      </div>

                      {shadow && typeof shadow === 'object' && (
                        <div className="space-y-4 p-4 border rounded-lg bg-muted/50">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <Label className="mb-1 block">
                                X Offset: {shadow.offsetX}px
                              </Label>
                              <Slider
                                value={[shadow.offsetX]}
                                onValueChange={([value]) =>
                                  setShadow({ ...shadow, offsetX: value })
                                }
                                min={-20}
                                max={20}
                                step={1}
                                className="py-2"
                              />
                            </div>
                            <div>
                              <Label className="mb-1 block">
                                Y Offset: {shadow.offsetY}px
                              </Label>
                              <Slider
                                value={[shadow.offsetY]}
                                onValueChange={([value]) =>
                                  setShadow({ ...shadow, offsetY: value })
                                }
                                min={-20}
                                max={20}
                                step={1}
                                className="py-2"
                              />
                            </div>
                          </div>

                          <div>
                            <Label className="mb-1 block">
                              Blur: {shadow.blur}px
                            </Label>
                            <Slider
                              value={[shadow.blur]}
                              onValueChange={([value]) =>
                                setShadow({ ...shadow, blur: value })
                              }
                              min={0}
                              max={30}
                              step={1}
                              className="py-2"
                            />
                          </div>

                          <div>
                            <Label className="mb-2 block">Shadow Color</Label>
                            <Input
                              type="color"
                              value={
                                shadow.color.includes('rgba')
                                  ? '#000000'
                                  : shadow.color
                              }
                              onChange={(e) =>
                                setShadow({ ...shadow, color: e.target.value })
                              }
                              className="w-12 h-8 rounded border cursor-pointer p-1"
                            />
                          </div>
                        </div>
                      )}
                    </TabsContent>

                    {/* Transform Tab */}
                    <TabsContent value="transform" className="mt-0 space-y-6">
                      <div>
                        <Label className="mb-2 block">
                          Rotation: {rotation}°
                        </Label>
                        <Slider
                          value={[rotation]}
                          onValueChange={([value]) => setRotation(value)}
                          min={-180}
                          max={180}
                          step={5}
                          className="py-2"
                        />
                      </div>

                      <div>
                        <Label className="mb-2 block">Skew X: {skew.x}°</Label>
                        <Slider
                          value={[skew.x]}
                          onValueChange={([value]) =>
                            setSkew({ ...skew, x: value })
                          }
                          min={-30}
                          max={30}
                          step={1}
                          className="py-2"
                        />
                      </div>

                      <div>
                        <Label className="mb-2 block">Skew Y: {skew.y}°</Label>
                        <Slider
                          value={[skew.y]}
                          onValueChange={([value]) =>
                            setSkew({ ...skew, y: value })
                          }
                          min={-30}
                          max={30}
                          step={1}
                          className="py-2"
                        />
                      </div>
                    </TabsContent>
                  </div>
                </Tabs>
              </CardContent>
            </Card>
          </div>

          {/* Preview Panel */}
          <div className="lg:col-span-3">
            <Card className="h-full min-h-[600px] border-border/60 bg-background/80 backdrop-blur">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Live Preview</CardTitle>
                  <div className="flex gap-2">
                    <Select
                      value={backgroundStyle}
                      onValueChange={(v) =>
                        setBackgroundStyle(v as BackgroundStyle)
                      }
                    >
                      <SelectTrigger className="w-[130px]">
                        <SelectValue placeholder="Background" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="dark">Dark</SelectItem>
                        <SelectItem value="light">Light</SelectItem>
                        <SelectItem value="colorful">Colorful</SelectItem>
                        <SelectItem value="sunset">Sunset</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button variant="outline" size="sm">
                      <Copy className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div
                  className={`bg-dot-grid flex min-h-[500px] items-center justify-center rounded-b-lg border-t bg-cover bg-center p-8`}
                >
                  <div className="text-center">
                    <CreativeText {...textProps} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Export Options */}
        <Card className="mt-6">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <Download className="w-5 h-5" />
              Export Options
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-3">
              <Button variant="outline">
                <Copy className="w-4 h-4 mr-2" />
                Copy CSS
              </Button>
              <Button variant="outline">
                <Copy className="w-4 h-4 mr-2" />
                Copy React Props
              </Button>
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Export as PNG
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default CreativeTextPlayground;
