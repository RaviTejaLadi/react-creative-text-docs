import { useMemo, useState } from 'react';
import { Code2, Download, Search, Sparkles, Type } from 'lucide-react';
import {
  Alert,
  AlertBody,
  AlertHeader,
  Badge,
  Breadcrumb,
  BreadcrumbItem,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CloseButton,
  Code,
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  JsonViewer,
  ListGroupItem,
  ListGroups,
  Paragraph,
  SectionHeader,
  SectionHeaderSubTitle,
  SectionHeaderTitle,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Tabs,
  Tag,
  TagText,
  ToggleGroup,
  ToggleGroupItem,
} from 'kalki-ui';
import { SyntaxHighlighter } from '@/components/SyntaxHighLighter/SyntaxHighLighter';
import { FieldInput } from '@/components/fields';
import { PACKAGE_VERSION } from '@/lib/site';

type PropGroup =
  | 'All'
  | 'Content'
  | 'Typography'
  | 'Color'
  | 'Effects'
  | 'Motion'
  | 'Transform'
  | 'Layout'
  | 'Fonts & A11y';

interface PropDoc {
  name: string;
  group: Exclude<PropGroup, 'All'>;
  type: string;
  required?: boolean;
  defaultValue: string;
  description: string;
}

const PROP_DOCS: PropDoc[] = [
  {
    name: 'children',
    group: 'Content',
    type: 'string',
    required: true,
    defaultValue: '—',
    description:
      'Text content to render as SVG. Supports multi-line text using \\n.',
  },
  {
    name: 'fontFamily',
    group: 'Typography',
    type: 'string',
    defaultValue: '"Arial"',
    description: 'Google Font family name or system font stack.',
  },
  {
    name: 'fontSize',
    group: 'Typography',
    type: 'number | string',
    defaultValue: '"24px"',
    description:
      'Numbers are px; strings support CSS units (rem, clamp(), etc.).',
  },
  {
    name: 'fontWeight',
    group: 'Typography',
    type: 'number | string',
    defaultValue: '"normal"',
    description: 'Font weight; auto-requested from Google Fonts with fallback.',
  },
  {
    name: 'fontStyle',
    group: 'Typography',
    type: '"normal" | "italic"',
    defaultValue: '"normal"',
    description: 'Font style; italic axis requested with graceful fallback.',
  },
  {
    name: 'textAlign',
    group: 'Typography',
    type: '"left" | "center" | "right"',
    defaultValue: '"center"',
    description:
      'Horizontal alignment (especially useful for multi-line text).',
  },
  {
    name: 'textDecoration',
    group: 'Typography',
    type: '"none" | "underline" | "line-through" | "overline"',
    defaultValue: '"none"',
    description: 'SVG text decoration line.',
  },
  {
    name: 'letterSpacing',
    group: 'Typography',
    type: 'number | string',
    defaultValue: '"normal"',
    description: 'Letter spacing (numbers are treated as px).',
  },
  {
    name: 'lineHeight',
    group: 'Typography',
    type: 'number | string',
    defaultValue: '1.2',
    description:
      'Multiplier used for multi-line <tspan> stacking and viewBox height.',
  },
  {
    name: 'textTransform',
    group: 'Typography',
    type: 'TextTransformType',
    defaultValue: '"none"',
    description:
      'CSS text-transform: none | uppercase | lowercase | capitalize.',
  },
  {
    name: 'color',
    group: 'Color',
    type: 'string',
    defaultValue: '"white"',
    description: 'Fill color of the text (ignored when gradient is provided).',
  },
  {
    name: 'gradient',
    group: 'Color',
    type: 'GradientConfig',
    defaultValue: '—',
    description:
      'Linear or radial gradient with angle, custom stops, and animation.',
  },
  {
    name: 'opacity',
    group: 'Color',
    type: 'number',
    defaultValue: '1',
    description: 'Overall SVG opacity from 0 to 1.',
  },
  {
    name: 'strokeColor',
    group: 'Effects',
    type: 'string',
    defaultValue: '"black"',
    description: 'Outline color painted via paintOrder="stroke fill".',
  },
  {
    name: 'strokeWidth',
    group: 'Effects',
    type: 'number',
    defaultValue: '2',
    description: 'Stroke width in px. Set to 0 to disable the outline.',
  },
  {
    name: 'shadow',
    group: 'Effects',
    type: 'boolean | ShadowConfig | ShadowConfig[]',
    defaultValue: 'true',
    description:
      'Single shadow, default shadow, off, or layered array for 3D/neon.',
  },
  {
    name: 'animation',
    group: 'Motion',
    type: 'AnimationType',
    defaultValue: '"none"',
    description: 'none | fade | slide | pop | bounce | float | glow | shimmer.',
  },
  {
    name: 'animationDuration',
    group: 'Motion',
    type: 'number | string',
    defaultValue: 'preset',
    description: 'Override animation duration (numbers are seconds).',
  },
  {
    name: 'animationDelay',
    group: 'Motion',
    type: 'number | string',
    defaultValue: '0',
    description: 'Delay before starting animation (numbers are seconds).',
  },
  {
    name: 'animationIterationCount',
    group: 'Motion',
    type: 'number | "infinite"',
    defaultValue: 'preset',
    description: 'Override animation iteration count.',
  },
  {
    name: 'rotation',
    group: 'Transform',
    type: 'number',
    defaultValue: '0',
    description: 'Rotation in degrees inside an auto-expanded SVG viewBox.',
  },
  {
    name: 'skew',
    group: 'Transform',
    type: '{ x?: number; y?: number }',
    defaultValue: '{ x: 0, y: 0 }',
    description:
      'Horizontal and vertical skew in degrees without edge clipping.',
  },
  {
    name: 'padding',
    group: 'Transform',
    type: 'number',
    defaultValue: '0',
    description:
      'Extra padding in SVG user units beyond auto stroke/shadow bleed.',
  },
  {
    name: 'responsive',
    group: 'Layout',
    type: 'boolean',
    defaultValue: 'true',
    description: 'Stretches SVG width to 100% of container when true.',
  },
  {
    name: 'maxWidth',
    group: 'Layout',
    type: 'number | string',
    defaultValue: '—',
    description: 'Max width of the root wrapper (numbers are px).',
  },
  {
    name: 'preserveAspectRatio',
    group: 'Layout',
    type: 'string',
    defaultValue: '"xMidYMid meet"',
    description: 'SVG preserveAspectRatio attribute.',
  },
  {
    name: 'className',
    group: 'Layout',
    type: 'string',
    defaultValue: '—',
    description: 'Extra classes forwarded to the root wrapper.',
  },
  {
    name: 'style',
    group: 'Layout',
    type: 'CSSProperties',
    defaultValue: '—',
    description: 'Inline styles merged onto the root wrapper.',
  },
  {
    name: 'onFontLoad',
    group: 'Fonts & A11y',
    type: '() => void',
    defaultValue: '—',
    description:
      'Fires once requested font loads (or if cached). Ref-stabilized.',
  },
  {
    name: 'onFontError',
    group: 'Fonts & A11y',
    type: '(error: unknown) => void',
    defaultValue: '—',
    description: 'Fires on font failure; text falls back to fallbackFont.',
  },
  {
    name: 'fallbackFont',
    group: 'Fonts & A11y',
    type: 'string',
    defaultValue: '"Arial, sans-serif"',
    description: 'Font stack shown while loading or if font fetch fails.',
  },
  {
    name: 'selectable',
    group: 'Fonts & A11y',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Allow users to highlight and copy the rendered SVG text.',
  },
  {
    name: 'decorative',
    group: 'Fonts & A11y',
    type: 'boolean',
    defaultValue: 'false',
    description:
      'Sets aria-hidden="true" and omits <title> for decorative graphics.',
  },
];

const GROUPS: PropGroup[] = [
  'All',
  'Content',
  'Typography',
  'Color',
  'Effects',
  'Motion',
  'Transform',
  'Layout',
  'Fonts & A11y',
];

const JSON_CONFIG_SAMPLE = {
  gradient: {
    type: 'linear',
    colors: ['#38bdf8', '#818cf8', '#f472b6'],
    angle: 120,
    stops: [0, 50, 100],
    animated: true,
  },
  neonShadowStack: [
    { offsetX: 0, offsetY: 0, blur: 6, color: '#00e5ff', opacity: 0.95 },
    { offsetX: 0, offsetY: 0, blur: 18, color: '#00e5ff', opacity: 0.6 },
  ],
  extrudeShadowStack: [
    { offsetX: 2, offsetY: 2, blur: 0, color: '#1e1b4b', opacity: 1 },
    { offsetX: 4, offsetY: 4, blur: 0, color: '#1e1b4b', opacity: 0.9 },
    { offsetX: 6, offsetY: 6, blur: 0, color: '#1e1b4b', opacity: 0.8 },
  ],
  skew: { x: -6, y: 0 },
};

export function APIReferencePage() {
  const [group, setGroup] = useState<PropGroup>('All');
  const [query, setQuery] = useState('');

  const filteredProps = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROP_DOCS.filter((p) => {
      if (group !== 'All' && p.group !== group) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.type.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.group.toLowerCase().includes(q)
      );
    });
  }, [group, query]);

  return (
    <div className="container max-w-6xl py-10 sm:py-12">
      <div className="space-y-8 sm:space-y-10">
        <Breadcrumb separator="chevron" size="sm">
          <BreadcrumbItem to="/">Home</BreadcrumbItem>
          <BreadcrumbItem active>API Reference</BreadcrumbItem>
        </Breadcrumb>

        <SectionHeader variant="transparent" size="lg" className="max-w-2xl p-0">
          <SectionHeaderTitle className="text-3xl sm:text-4xl">
            API Reference
          </SectionHeaderTitle>
          <SectionHeaderSubTitle className="text-[15px] leading-relaxed">
            Complete reference for <Code variant="primary">CreativeText</Code>{' '}
            (v{PACKAGE_VERSION}) props, exported utilities, TypeScript
            interfaces, and config schemas. All standard{' '}
            <Code>HTMLAttributes&lt;HTMLDivElement&gt;</Code> and{' '}
            <Code>ref</Code> are forwarded.
          </SectionHeaderSubTitle>
        </SectionHeader>

        <Alert variant="success">
          <AlertHeader className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>100% Backwards Compatible</span>
          </AlertHeader>
          <AlertBody>
            Every v1.2/v1.3 prop continues to work unchanged while unlocking
            multi-line <Code>\n</Code> text, <Code>fontWeight</Code>,{' '}
            <Code>fontStyle</Code>, layered <Code>ShadowConfig[]</Code>,
            radial/angled/animated gradients, and built-in SVG/PNG export
            utilities.
          </AlertBody>
        </Alert>

        <Card className="docs-card overflow-hidden">
          <CardHeader className="space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle>Component Props</CardTitle>
                <CardDescription>
                  Showing {filteredProps.length} of {PROP_DOCS.length} props
                </CardDescription>
              </div>
              <div className="relative w-full sm:w-72">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <FieldInput
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter props…"
                  aria-label="Filter props"
                  className="pl-9 pr-9"
                />
                {query && (
                  <CloseButton
                    size="sm"
                    aria-label="Clear filter"
                    onClick={() => setQuery('')}
                    className="absolute right-1.5 top-1/2 -translate-y-1/2"
                  />
                )}
              </div>
            </div>

            <div>
              <ToggleGroup
                type="single"
                size="sm"
                value={[group]}
                aria-label="Filter props by category"
                onValueChange={(next) => {
                  const selected = next[0];
                  if (selected) setGroup(selected as PropGroup);
                }}
                className="flex-wrap justify-start"
              >
                {GROUPS.map((g) => (
                  <ToggleGroupItem
                    key={g}
                    value={g}
                    className="whitespace-nowrap text-xs"
                  >
                    {g}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </div>
          </CardHeader>

          <CardContent className="p-0 sm:px-6 sm:pb-6">
            {filteredProps.length === 0 ? (
              <div className="p-6">
                <Empty className="py-10">
                  <EmptyHeader>
                    <EmptyMedia variant="icon">
                      <Search />
                    </EmptyMedia>
                    <EmptyTitle>
                      No props match &ldquo;{query}&rdquo;
                    </EmptyTitle>
                    <EmptyDescription>
                      Try clearing your search or switching back to All.
                    </EmptyDescription>
                  </EmptyHeader>
                  <EmptyContent>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setQuery('');
                        setGroup('All');
                      }}
                    >
                      Reset filters
                    </Button>
                  </EmptyContent>
                </Empty>
              </div>
            ) : (
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell isHeader>Prop</TableCell>
                    <TableCell isHeader>Type</TableCell>
                    <TableCell isHeader>Default</TableCell>
                    <TableCell isHeader>Description</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredProps.map((prop) => (
                    <TableRow key={prop.name}>
                      <TableCell className="whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <Code variant="primary" size="sm">
                            {prop.name}
                          </Code>
                          {prop.required && (
                            <Badge variant="danger" size="sm">
                              required
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="min-w-[160px] font-mono text-xs text-foreground/85">
                        {prop.type}
                      </TableCell>
                      <TableCell className="whitespace-nowrap font-mono text-xs text-muted-foreground">
                        {prop.defaultValue}
                      </TableCell>
                      <TableCell className="min-w-[220px] text-sm text-muted-foreground">
                        {prop.description}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>

        <Card className="docs-card">
          <CardHeader>
            <CardTitle className="text-lg">Exported Helper Modules</CardTitle>
            <CardDescription>
              Zero-dependency utilities shipped alongside the component
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ListGroups size="sm">
              <ListGroupItem
                icon={<Type className="h-4 w-4 text-primary" aria-hidden="true" />}
                label="loadFont() / preloadFonts() / isSystemFont() / clearFontCache()"
                description="Warm up Google Fonts with automatic single-weight fallback and in-memory deduplication."
              />
              <ListGroupItem
                icon={<Code2 className="h-4 w-4 text-primary" aria-hidden="true" />}
                label="serializeSvg() / serializeSvgWithFonts() / copyCreativeTextSvg()"
                description="Serialize crisp standalone SVG markup with embedded @font-face definitions for Figma & Illustrator."
              />
              <ListGroupItem
                icon={<Download className="h-4 w-4 text-primary" aria-hidden="true" />}
                label="downloadCreativeTextSvg() / downloadCreativeTextPng()"
                description="One-line client-side downloads with configurable scale (2× retina) and background fill."
              />
            </ListGroups>
          </CardContent>
        </Card>

        <Tabs
          size="sm"
          aria-label="Types, helpers, and JSON schemas"
          bodyStyles={{
            border: 'none',
            background: 'transparent',
            boxShadow: 'none',
            borderRadius: 0,
            overflow: 'visible',
          }}
        >
          <Tab label="TypeScript Types" value="types" className="p-0 pt-2">
            <SyntaxHighlighter
              language="ts"
              title="react-creative-text/dist/index.d.ts"
              code={`export type DirectionType =
  | 'horizontal'
  | 'vertical'
  | 'diagonal'
  | 'diagonal-reverse';

export type GradientType = 'linear' | 'radial';

export type AnimationType =
  | 'none' | 'fade' | 'slide' | 'pop'
  | 'bounce' | 'float' | 'glow' | 'shimmer';

export type TextAlignType = 'left' | 'center' | 'right';
export type TextDecorationType = 'none' | 'underline' | 'line-through' | 'overline';
export type TextTransformType = 'none' | 'uppercase' | 'lowercase' | 'capitalize';

export interface ShadowConfig {
  offsetX?: number;  // default 2
  offsetY?: number;  // default 2
  blur?: number;     // default 4
  color?: string;    // default "rgba(0,0,0,0.5)"
  opacity?: number;  // default 0.8
}

export interface GradientConfig {
  colors: string[];
  type?: GradientType;       // default "linear"
  direction?: DirectionType; // default "horizontal"
  angle?: number;            // overrides direction (CSS degrees)
  stops?: number[];          // optional stop offsets (0–100)
  animated?: boolean;        // respects prefers-reduced-motion
}`}
            />
          </Tab>

          <Tab label="Helper Utilities" value="helpers" className="p-0 pt-2">
            <SyntaxHighlighter
              language="ts"
              title="utilities.ts"
              code={`import {
  loadFont,
  preloadFonts,
  isSystemFont,
  clearFontCache,
  serializeSvg,
  serializeSvgWithFonts,
  copyCreativeTextSvg,
  downloadCreativeTextSvg,
  downloadCreativeTextPng,
} from 'react-creative-text';

// Font helpers
await loadFont('Poppins', { weights: [600, 800], italic: false });
const results = await preloadFonts(['Pacifico', 'Righteous', 'Bungee']);
isSystemFont('Arial'); // true
clearFontCache();      // useful in unit tests

// Export helpers (accept either wrapper ref.current or <svg> element)
const rawMarkup = serializeSvg(wrapperRef.current);
const standaloneSvg = await serializeSvgWithFonts(wrapperRef.current);
await copyCreativeTextSvg(wrapperRef.current);          // embeds font by default
await downloadCreativeTextSvg(wrapperRef.current, 'headline.svg');
await downloadCreativeTextPng(wrapperRef.current, {
  filename: 'headline.png',
  scale: 2,
  background: '#0b1120',
});`}
            />
          </Tab>

          <Tab label="JSON Config Viewer" value="json" className="p-0 pt-2">
            <Card className="docs-card">
              <CardContent className="p-4 sm:p-5">
                <Paragraph size="sm" className="mb-3 text-sm text-muted-foreground">
                  Inspect and copy ready-to-use <Code>GradientConfig</Code> and
                  layered <Code>ShadowConfig[]</Code> payloads (rendered with
                  Kalki UI&apos;s <Code variant="info">JsonViewer</Code>).
                </Paragraph>
                <JsonViewer data={JSON_CONFIG_SAMPLE} indentation={2} />
              </CardContent>
            </Card>
          </Tab>
        </Tabs>

        <Card className="docs-card">
          <CardHeader>
            <CardTitle className="text-lg">
              Popular Display &amp; Body Fonts
            </CardTitle>
            <CardDescription>
              Single-weight display fonts automatically fall back gracefully
              when bold or italic is requested
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {[
              'Poppins',
              'Bungee',
              'Righteous',
              'Playfair Display',
              'Anton',
              'Orbitron',
              'Pacifico',
              'Dancing Script',
              'Fredoka One',
              'Bangers',
              'Lobster',
              'Comfortaa',
            ].map((font) => (
              <Tag key={font} variant="primary" size="sm">
                <TagText>{font}</TagText>
              </Tag>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
