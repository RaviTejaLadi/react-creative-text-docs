import { useState } from 'react';
import { Copy, Play, Palette, Type, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import TextStyle from '@/components/text-style-demo';
import { toast } from 'sonner';

const googleFonts = [
  'Pacifico',
  'Righteous',
  'Fredoka One',
  'Bungee',
  'Monoton',
  'Creepster',
  'Shadows Into Light',
  'Permanent Marker',
  'Lobster',
  'Dancing Script',
  'Great Vibes',
  'Kaushan Script',
];

const presetExamples = [
  {
    title: 'Neon Glow',
    code: `<TextStyle
  fontFamily="Righteous"
  fontSize="80px"
  color="#00ff88"
  strokeColor="#004d2a"
  strokeWidth={4}
  shadow={true}
>
  NEON GLOW
</TextStyle>`,
    props: {
      fontFamily: 'Righteous',
      fontSize: '80px',
      color: '#00ff88',
      strokeColor: '#004d2a',
      strokeWidth: 4,
      shadow: true,
      text: 'NEON GLOW',
    },
  },
  {
    title: 'Retro Style',
    code: `<TextStyle
  fontFamily="Fredoka One"
  fontSize="70px"
  color="#ff6b35"
  strokeColor="#2c1810"
  strokeWidth={6}
  shadow={true}
>
  RETRO
</TextStyle>`,
    props: {
      fontFamily: 'Fredoka One',
      fontSize: '70px',
      color: '#ff6b35',
      strokeColor: '#2c1810',
      strokeWidth: 6,
      shadow: true,
      text: 'RETRO',
    },
  },
  {
    title: 'Ocean Wave',
    code: `<TextStyle
  fontFamily="Pacifico"
  fontSize="65px"
  color="#4fc3f7"
  strokeColor="#01579b"
  strokeWidth={5}
  shadow={true}
>
  Ocean Wave
</TextStyle>`,
    props: {
      fontFamily: 'Pacifico',
      fontSize: '65px',
      color: '#4fc3f7',
      strokeColor: '#01579b',
      strokeWidth: 5,
      shadow: true,
      text: 'Ocean Wave',
    },
  },
  {
    title: 'Fire Effect',
    code: `<TextStyle
  fontFamily="Bungee"
  fontSize="75px"
  color="#ff5722"
  strokeColor="#b71c1c"
  strokeWidth={7}
  shadow={true}
>
  FIRE
</TextStyle>`,
    props: {
      fontFamily: 'Bungee',
      fontSize: '75px',
      color: '#ff5722',
      strokeColor: '#b71c1c',
      strokeWidth: 7,
      shadow: true,
      text: 'FIRE',
    },
  },
];

const copyToClipboard = (text: string) => {
  navigator.clipboard.writeText(text);
  toast.success('Code copied to clipboard!');
};

export function ExamplesPage() {
  const [playgroundProps, setPlaygroundProps] = useState({
    text: 'Custom Text',
    fontFamily: 'Pacifico',
    fontSize: 72,
    color: '#ffffff',
    strokeColor: '#000000',
    strokeWidth: 8,
    shadow: true,
  });

  const updateProp = (key: string, value: any) => {
    setPlaygroundProps((prev) => ({ ...prev, [key]: value }));
  };

  const generateCode = () => {
    return `<TextStyle
  fontFamily="${playgroundProps.fontFamily}"
  fontSize="${playgroundProps.fontSize}px"
  color="${playgroundProps.color}"
  strokeColor="${playgroundProps.strokeColor}"
  strokeWidth={${playgroundProps.strokeWidth}}
  shadow={${playgroundProps.shadow}}
>
  ${playgroundProps.text}
</TextStyle>`;
  };

  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8 max-w-7xl">
      <div className="space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Examples & Playground
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Explore interactive examples and create your own text styles
          </p>
        </div>

        <Tabs defaultValue="playground" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="playground" className="flex items-center gap-2">
              <Play className="h-4 w-4" />
              Interactive Playground
            </TabsTrigger>
            <TabsTrigger value="presets" className="flex items-center gap-2">
              <Sparkles className="h-4 w-4" />
              Preset Examples
            </TabsTrigger>
          </TabsList>

          <TabsContent value="playground" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Palette className="h-5 w-5" />
                    Customize Your Text
                  </CardTitle>
                  <CardDescription>
                    Adjust the properties to see real-time changes
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="text">Text Content</Label>
                    <Input
                      id="text"
                      value={playgroundProps.text}
                      onChange={(e) => updateProp('text', e.target.value)}
                      placeholder="Enter your text"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="fontFamily">Font Family</Label>
                    <Select
                      value={playgroundProps.fontFamily}
                      onValueChange={(value) => updateProp('fontFamily', value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select a font" />
                      </SelectTrigger>
                      <SelectContent>
                        {googleFonts.map((font) => (
                          <SelectItem key={font} value={font}>
                            {font}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="fontSize">
                      Font Size: {playgroundProps.fontSize}px
                    </Label>
                    <Slider
                      id="fontSize"
                      min={20}
                      max={120}
                      step={2}
                      value={[playgroundProps.fontSize]}
                      onValueChange={(value) =>
                        updateProp('fontSize', value[0])
                      }
                      className="w-full"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="color">Text Color</Label>
                      <Input
                        id="color"
                        type="color"
                        value={playgroundProps.color}
                        onChange={(e) => updateProp('color', e.target.value)}
                        className="h-10"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="strokeColor">Stroke Color</Label>
                      <Input
                        id="strokeColor"
                        type="color"
                        value={playgroundProps.strokeColor}
                        onChange={(e) =>
                          updateProp('strokeColor', e.target.value)
                        }
                        className="h-10"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="strokeWidth">
                      Stroke Width: {playgroundProps.strokeWidth}px
                    </Label>
                    <Slider
                      id="strokeWidth"
                      min={0}
                      max={15}
                      step={1}
                      value={[playgroundProps.strokeWidth]}
                      onValueChange={(value) =>
                        updateProp('strokeWidth', value[0])
                      }
                      className="w-full"
                    />
                  </div>

                  <div className="flex items-center space-x-2">
                    <Switch
                      id="shadow"
                      checked={playgroundProps.shadow}
                      onCheckedChange={(checked) =>
                        updateProp('shadow', checked)
                      }
                    />
                    <Label htmlFor="shadow">Drop Shadow</Label>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Type className="h-5 w-5" />
                    Live Preview
                  </CardTitle>
                  <CardDescription>
                    See your text style in real-time
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-lg">
                    <TextStyle
                      fontFamily={playgroundProps.fontFamily}
                      fontSize={`${playgroundProps.fontSize}px`}
                      color={playgroundProps.color}
                      strokeColor={playgroundProps.strokeColor}
                      strokeWidth={playgroundProps.strokeWidth}
                      shadow={playgroundProps.shadow}
                    >
                      {playgroundProps.text}
                    </TextStyle>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label>Generated Code</Label>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => copyToClipboard(generateCode())}
                      >
                        <Copy className="mr-2 h-4 w-4" />
                        Copy
                      </Button>
                    </div>
                    <div className="bg-muted rounded-lg p-4 max-h-48 overflow-y-auto">
                      <pre className="text-sm">
                        <code>{generateCode()}</code>
                      </pre>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="presets" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              {presetExamples.map((example, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      {example.title}
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => copyToClipboard(example.code)}
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-lg">
                      <TextStyle
                        fontFamily={example.props.fontFamily}
                        fontSize={example.props.fontSize}
                        color={example.props.color}
                        strokeColor={example.props.strokeColor}
                        strokeWidth={example.props.strokeWidth}
                        shadow={example.props.shadow}
                      >
                        {example.props.text}
                      </TextStyle>
                    </div>

                    <div className="bg-muted rounded-lg p-4">
                      <pre className="text-sm overflow-x-auto">
                        <code>{example.code}</code>
                      </pre>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        <Card>
          <CardHeader>
            <CardTitle>Popular Google Fonts</CardTitle>
            <CardDescription>
              Quick reference for popular font families that work great with
              TextStyle
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {googleFonts.map((font) => (
                <div key={font} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Badge variant="outline">{font}</Badge>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => updateProp('fontFamily', font)}
                    >
                      Try it
                    </Button>
                  </div>
                  <div
                    className="bg-muted rounded p-2 text-center cursor-pointer hover:bg-muted/80 transition-colors"
                    onClick={() => updateProp('fontFamily', font)}
                    style={{ fontFamily: font }}
                  >
                    Sample Text
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
