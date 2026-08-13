import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from 'kalki-ui';
import { SyntaxHighlighter } from '@/components/SyntaxHighLighter/SyntaxHighLighter';

const props = [
  {
    name: 'children',
    type: 'string',
    required: true,
    default: '-',
    description: 'The text content to display',
  },
  {
    name: 'fontFamily',
    type: 'GoogleFontFamily',
    required: false,
    default: '"Pacifico"',
    description: 'Google Font family name to use',
  },
  {
    name: 'fontSize',
    type: 'number | string',
    required: false,
    default: '"72px"',
    description: 'Size of the text (supports CSS units)',
  },
  {
    name: 'color',
    type: 'string',
    required: false,
    default: '"white"',
    description: 'Fill color of the text (CSS color value)',
  },
  {
    name: 'strokeColor',
    type: 'string',
    required: false,
    default: '"black"',
    description: 'Stroke/outline color of the text',
  },
  {
    name: 'strokeWidth',
    type: 'number',
    required: false,
    default: '8',
    description: 'Width of the text stroke in pixels',
  },
  {
    name: 'shadow',
    type: 'boolean | { offsetX?: number; offsetY?: number; blur?: number; color?: string; opacity?: number }',
    required: false,
    default: 'false',
    description: 'Drop shadow effect or custom shadow properties',
  },
  {
    name: 'gradient',
    type: '{ colors: string[]; direction?: "horizontal" | "vertical" | "diagonal" }',
    required: false,
    default: '-',
    description: 'Applies gradient fill with colors and direction',
  },
  {
    name: 'animation',
    type: '"none" | "fade" | "slide" | "bounce" | "glow"',
    required: false,
    default: '"none"',
    description: 'Animation effect applied to the text',
  },
  {
    name: 'responsive',
    type: 'boolean',
    required: false,
    default: 'false',
    description: 'Adjusts text size responsively to container width',
  },
  {
    name: 'maxWidth',
    type: 'number | string',
    required: false,
    default: '-',
    description: 'Maximum width for text wrapping (CSS units supported)',
  },
  {
    name: 'className',
    type: 'string',
    required: false,
    default: '""',
    description: 'Additional CSS classes for the text container',
  },
  {
    name: 'style',
    type: 'React.CSSProperties',
    required: false,
    default: '-',
    description: 'Inline CSS styles applied directly to the text',
  },
  {
    name: 'onFontLoad',
    type: '() => void',
    required: false,
    default: '-',
    description: 'Callback when the font successfully loads',
  },
  {
    name: 'onFontError',
    type: '(error: unknown) => void',
    required: false,
    default: '-',
    description: 'Callback when font loading fails',
  },
  {
    name: 'fallbackFont',
    type: 'string',
    required: false,
    default: '"sans-serif"',
    description: 'Fallback font used if Google Font fails',
  },
  {
    name: 'letterSpacing',
    type: 'number | string',
    required: false,
    default: '0',
    description: 'Spacing between letters (CSS units supported)',
  },
  {
    name: 'lineHeight',
    type: 'number | string',
    required: false,
    default: 'normal',
    description: 'Line height for text (CSS units supported)',
  },
  {
    name: 'textTransform',
    type: '"none" | "uppercase" | "lowercase" | "capitalize"',
    required: false,
    default: '"none"',
    description: 'Controls capitalization style of the text',
  },
  {
    name: 'opacity',
    type: 'number',
    required: false,
    default: '1',
    description: 'Opacity level of the text (0 to 1)',
  },
  {
    name: 'rotation',
    type: 'number',
    required: false,
    default: '0',
    description: 'Rotation angle for the text in degrees',
  },
  {
    name: 'skew',
    type: '{ x?: number; y?: number }',
    required: false,
    default: '-',
    description: 'Skews the text along X and/or Y axis',
  },
];

const examples = [
  {
    title: 'Basic Text',
    code: `<CreativeText>
  Hello World
</CreativeText>`,
    description: 'Simple text with default styling',
  },
  {
    title: 'Custom Font',
    code: `<CreativeText fontFamily="Righteous">
  Custom Font
</CreativeText>`,
    description: 'Using a different Google Font',
  },
  {
    title: 'Colorful Text',
    code: `<CreativeText
  color="#ff6b6b"
  strokeColor="#4ecdc4"
  strokeWidth={6}
>
  Colorful Text
</CreativeText>`,
    description: 'Custom colors and stroke width',
  },
  {
    title: 'Large Text',
    code: `<CreativeText
  fontSize="120px"
  fontFamily="Bungee"
  shadow={false}
>
  BIG TEXT
</CreativeText>`,
    description: 'Large text without shadow',
  },
];

export function APIReferencePage() {
  return (
    <div className="container max-w-6xl py-10 sm:py-12">
      <div className="space-y-6 sm:space-y-8">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            API Reference
          </h1>
          <p className="mt-3 text-base text-muted-foreground sm:mt-4 sm:text-lg">
            Complete documentation for the CreativeText component
          </p>
        </div>

        <Card className="docs-card overflow-hidden">
          <CardHeader>
            <CardTitle>CreativeText Component</CardTitle>
            <CardDescription>
              The main component for creating stylized text with SVG rendering
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-3">Import</h3>
                <SyntaxHighlighter
                  language="tsx"
                  code={` import { CreativeText } from 'react-creative-text';`}
                />
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-3">Props</h3>
                <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell isHeader>Prop</TableCell>
                        <TableCell isHeader>Type</TableCell>
                        <TableCell isHeader>Required</TableCell>
                        <TableCell isHeader>Default</TableCell>
                        <TableCell isHeader>Description</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {props.map((prop) => (
                        <TableRow key={prop.name}>
                          <TableCell className="font-mono font-medium text-foreground">
                            {prop.name}
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant="outline"
                              className="max-w-[12rem] whitespace-normal break-all font-mono text-xs sm:max-w-none"
                            >
                              {prop.type}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            {prop.required ? (
                              <Badge variant="danger" className="text-xs">
                                Required
                              </Badge>
                            ) : (
                              <Badge variant="secondary" className="text-xs">
                                Optional
                              </Badge>
                            )}
                          </TableCell>
                          <TableCell className="font-mono text-sm">
                            {prop.default}
                          </TableCell>
                          <TableCell className="text-sm text-muted-foreground">
                            {prop.description}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="docs-card overflow-hidden">
          <CardHeader>
            <CardTitle>TypeScript Interface</CardTitle>
            <CardDescription>
              Full TypeScript definition for the component props
            </CardDescription>
          </CardHeader>
          <CardContent>
            <SyntaxHighlighter
              language="tsx"
              code={`export type GoogleFontFamily = (typeof googleFontFamilies)[number];
export type DirectionType = 'horizontal' | 'vertical' | 'diagonal';
export type AnimationType = 'none' | 'fade' | 'slide' | 'bounce' | 'glow';
export type TextTransformType =
  | 'none'
  | 'uppercase'
  | 'lowercase'
  | 'capitalize';

export interface CreativeTextProps {
  children: string;
  fontFamily?: GoogleFontFamily;
  fontSize?: number | string;
  color?: string;
  strokeColor?: string;
  strokeWidth?: number;
  shadow?:
    | boolean
    | {
        offsetX?: number;
        offsetY?: number;
        blur?: number;
        color?: string;
        opacity?: number;
      };
  gradient?: {
    colors: string[];
    direction?: DirectionType;
  };
  animation?: AnimationType;
  responsive?: boolean;
  maxWidth?: number | string;
  className?: string;
  style?: React.CSSProperties;
  onFontLoad?: () => void;
  onFontError?: (error: unknown) => void;
  fallbackFont?: string;
  letterSpacing?: number | string;
  lineHeight?: number | string;
  textTransform?: TextTransformType;
  opacity?: number;
  rotation?: number;
  skew?: {
    x?: number;
    y?: number;
  };
}`}
            />
          </CardContent>
        </Card>

        <div className="grid gap-6 md:grid-cols-2">
          {examples.map((example, index) => (
            <Card key={index} className="docs-card min-w-0 overflow-hidden">
              <CardHeader>
                <CardTitle className="text-lg">{example.title}</CardTitle>
                <CardDescription>{example.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <SyntaxHighlighter language="tsx" code={example.code} />
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="docs-card">
          <CardHeader>
            <CardTitle>Font Loading</CardTitle>
            <CardDescription>
              How Google Fonts are loaded and managed
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <h4 className="font-medium">Automatic Font Loading</h4>
              <p className="text-sm text-muted-foreground">
                When you specify a{' '}
                <code className="bg-muted px-1 rounded">fontFamily</code>, the
                component automatically loads the font from Google Fonts if it's
                not already available.
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="font-medium">Font Cleanup</h4>
              <p className="text-sm text-muted-foreground">
                Font stylesheets are automatically removed when the component
                unmounts to prevent memory leaks and duplicate font loads.
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="font-medium">Popular Google Fonts</h4>
              <div className="flex flex-wrap gap-2">
                {[
                  'Pacifico',
                  'Righteous',
                  'Fredoka One',
                  'Bungee',
                  'Monoton',
                  'Creepster',
                ].map((font) => (
                  <Badge key={font} variant="secondary" className="text-xs">
                    {font}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
