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
    description: 'The text content to render as SVG',
  },
  {
    name: 'fontFamily',
    type: 'string',
    required: false,
    default: '"Arial"',
    description: 'Google Font family name or web-safe / system font',
  },
  {
    name: 'fontSize',
    type: 'number | string',
    required: false,
    default: '"24px"',
    description: 'Font size (numbers are px; strings support CSS units / clamp())',
  },
  {
    name: 'color',
    type: 'string',
    required: false,
    default: '"white"',
    description: 'Fill color (ignored when gradient is set)',
  },
  {
    name: 'strokeColor',
    type: 'string',
    required: false,
    default: '"black"',
    description: 'Stroke / outline color',
  },
  {
    name: 'strokeWidth',
    type: 'number',
    required: false,
    default: '2',
    description: 'Stroke width in pixels (0 disables stroke)',
  },
  {
    name: 'shadow',
    type: 'boolean | ShadowConfig',
    required: false,
    default: 'true',
    description: 'true = default shadow; false = off; object = custom',
  },
  {
    name: 'gradient',
    type: 'GradientConfig',
    required: false,
    default: '-',
    description: 'Linear gradient fill; replaces color when set',
  },
  {
    name: 'animation',
    type: '"none" | "fade" | "slide" | "bounce" | "glow"',
    required: false,
    default: '"none"',
    description:
      'Scoped animation (does not use Tailwind class names). Respects prefers-reduced-motion',
  },
  {
    name: 'responsive',
    type: 'boolean',
    required: false,
    default: 'true',
    description: 'When true, SVG width is 100% of its container',
  },
  {
    name: 'maxWidth',
    type: 'number | string',
    required: false,
    default: '-',
    description: 'Max width of the wrapper (numbers are px)',
  },
  {
    name: 'className',
    type: 'string',
    required: false,
    default: '-',
    description: 'Host classes on the root (Tailwind, CSS modules, CSS-in-JS)',
  },
  {
    name: 'style',
    type: 'CSSProperties',
    required: false,
    default: '-',
    description: 'Inline styles on the root; merged after package layout defaults',
  },
  {
    name: 'onFontLoad',
    type: '() => void',
    required: false,
    default: '-',
    description: 'Called when the font is available (or already cached)',
  },
  {
    name: 'onFontError',
    type: '(error: unknown) => void',
    required: false,
    default: '-',
    description: 'Called when font loading fails; fallbackFont is still used',
  },
  {
    name: 'fallbackFont',
    type: 'string',
    required: false,
    default: '"Arial, sans-serif"',
    description: 'Font stack while loading or if Google Fonts fails',
  },
  {
    name: 'letterSpacing',
    type: 'number | string',
    required: false,
    default: '"normal"',
    description: 'Letter spacing (numbers are px)',
  },
  {
    name: 'lineHeight',
    type: 'number | string',
    required: false,
    default: '1.2',
    description: 'Used when measuring the SVG viewBox',
  },
  {
    name: 'textTransform',
    type: '"none" | "uppercase" | "lowercase" | "capitalize"',
    required: false,
    default: '"none"',
    description: 'CSS text-transform on the SVG text',
  },
  {
    name: 'opacity',
    type: 'number',
    required: false,
    default: '1',
    description: 'SVG opacity from 0 to 1',
  },
  {
    name: 'rotation',
    type: 'number',
    required: false,
    default: '0',
    description: 'Rotation in degrees (applied to the SVG)',
  },
  {
    name: 'skew',
    type: '{ x?: number; y?: number }',
    required: false,
    default: '{ x: 0, y: 0 }',
    description: 'Skew in degrees along X and/or Y',
  },
];

const examples = [
  {
    title: 'Basic text',
    code: `<CreativeText>
  Hello World
</CreativeText>`,
    description: 'Defaults: Arial, 24px, white fill, stroke, shadow',
  },
  {
    title: 'Custom font',
    code: `<CreativeText fontFamily="Righteous" fontSize="64px">
  Custom Font
</CreativeText>`,
    description: 'Google Font loaded on demand',
  },
  {
    title: 'Stroke + color',
    code: `<CreativeText
  color="#ff6b6b"
  strokeColor="#4ecdc4"
  strokeWidth={6}
>
  Colorful Text
</CreativeText>`,
    description: 'Custom fill and outline',
  },
  {
    title: 'Gradient + animation',
    code: `<CreativeText
  fontFamily="Bungee"
  fontSize="72px"
  gradient={{ colors: ['#ff6b6b', '#4ecdc4'], direction: 'horizontal' }}
  animation="fade"
  shadow={false}
>
  Gradient
</CreativeText>`,
    description: 'Gradient fill with scoped fade animation',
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
            Complete documentation for CreativeText (v1.3). Props also have
            JSDoc in the published types for editor IntelliSense.
          </p>
        </div>

        <Card className="docs-card overflow-hidden">
          <CardHeader>
            <CardTitle>CreativeText</CardTitle>
            <CardDescription>
              SVG text with strokes, shadows, gradients, Google Fonts, and
              scoped animations
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <h3 className="mb-3 text-lg font-semibold">Import</h3>
                <SyntaxHighlighter
                  language="tsx"
                  code={`import { CreativeText } from 'react-creative-text';
import type {
  CreativeTextProps,
  ShadowConfig,
  GradientConfig,
  AnimationType,
} from 'react-creative-text';`}
                />
              </div>

              <div>
                <h3 className="mb-3 text-lg font-semibold">Props</h3>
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
            <CardTitle>TypeScript interfaces</CardTitle>
            <CardDescription>
              Published type definitions (with JSDoc on each field)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <SyntaxHighlighter
              language="tsx"
              code={`export type GoogleFontFamily = string;
export type DirectionType = 'horizontal' | 'vertical' | 'diagonal';
export type AnimationType = 'none' | 'fade' | 'slide' | 'bounce' | 'glow';
export type TextTransformType =
  | 'none'
  | 'uppercase'
  | 'lowercase'
  | 'capitalize';

export interface ShadowConfig {
  offsetX?: number; // default 2
  offsetY?: number; // default 2
  blur?: number;    // default 4
  color?: string;   // default "rgba(0,0,0,0.5)"
  opacity?: number; // default 0.8
}

export interface GradientConfig {
  colors: string[];
  direction?: DirectionType; // default "horizontal"
}

export interface CreativeTextProps {
  children: string;
  fontFamily?: GoogleFontFamily;
  fontSize?: number | string;
  color?: string;
  strokeColor?: string;
  strokeWidth?: number;
  shadow?: boolean | ShadowConfig;
  gradient?: GradientConfig;
  animation?: AnimationType;
  responsive?: boolean;
  maxWidth?: number | string;
  className?: string;
  style?: CSSProperties;
  onFontLoad?: () => void;
  onFontError?: (error: unknown) => void;
  fallbackFont?: string;
  letterSpacing?: number | string;
  lineHeight?: number | string;
  textTransform?: TextTransformType;
  opacity?: number;
  rotation?: number;
  skew?: { x?: number; y?: number };
}`}
            />
          </CardContent>
        </Card>

        <div className="grid gap-6 md:grid-cols-2">
          {examples.map((example) => (
            <Card
              key={example.title}
              className="docs-card min-w-0 overflow-hidden"
            >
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
            <CardTitle>Style isolation</CardTitle>
            <CardDescription>
              How package CSS behaves in your project
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <h4 className="font-medium">Scoped modules</h4>
              <p className="text-sm text-muted-foreground">
                Animations and layout classes are hashed (
                <code className="rounded bg-muted px-1">rct_*</code>). There is
                no global <code className="rounded bg-muted px-1">*</code> reset
                and no Tailwind-like utility names such as{' '}
                <code className="rounded bg-muted px-1">animate-bounce</code>.
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="font-medium">Compose with your stack</h4>
              <p className="text-sm text-muted-foreground">
                Pass <code className="rounded bg-muted px-1">className</code> /
                <code className="rounded bg-muted px-1">style</code> for
                Tailwind, CSS Modules, styled-components, or Emotion. Host
                styles apply to the root wrapper.
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="font-medium">CSS entry points</h4>
              <SyntaxHighlighter
                language="ts"
                code={`// Usually automatic via JS import
import { CreativeText } from 'react-creative-text';

// Optional explicit import (SSR / edge cases)
import 'react-creative-text/styles.css';`}
              />
            </div>
          </CardContent>
        </Card>

        <Card className="docs-card">
          <CardHeader>
            <CardTitle>Font loading</CardTitle>
            <CardDescription>
              How Google Fonts are loaded and managed
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <h4 className="font-medium">Automatic loading</h4>
              <p className="text-sm text-muted-foreground">
                When you set{' '}
                <code className="rounded bg-muted px-1">fontFamily</code>, the
                component loads the font from Google Fonts if it is not a system
                font and not already available.
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="font-medium">Caching</h4>
              <p className="text-sm text-muted-foreground">
                Each family is requested at most once per page. Stylesheets stay
                in the document so later instances reuse them. SSR-safe: loading
                and measurement run on the client.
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
