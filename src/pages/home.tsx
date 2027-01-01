import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  ChevronRight,
  Copy,
  Download,
  Layers,
  Move3D,
  Palette,
  ShieldCheck,
  Type,
} from 'lucide-react';
import {
  Badge,
  Banner,
  BannerSubTitle,
  BannerTitle,
  Box,
  Button,
  ButtonIcon,
  ButtonText,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Heading,
  LinkButton,
  LinkIcon,
  LinkText,
  Paragraph,
  SectionHeader,
  SectionHeaderSubTitle,
  SectionHeaderTitle,
  Stack,
  Tab,
  Tabs,
  Text,
} from 'kalki-ui';
import { toast } from 'kalki-ui-toast';
import { CreativeText } from 'react-creative-text';
import {
  REAL_WORLD_CATEGORIES,
  REAL_WORLD_EXAMPLES,
} from '@/constants/real-world-examples';
import { RealWorldMockup } from '@/components/RealWorldMockups';
import { LogoMark } from '@/components/Logo';
import EnhancedInteractiveDemo from '../features/Playground/components/EnhancedInteractiveDemo';
import { SyntaxHighlighter } from '@/components/SyntaxHighLighter/SyntaxHighLighter';
import { PACKAGE_VERSION } from '@/lib/site';

const features = [
  {
    icon: ShieldCheck,
    badge: 'Isolated',
    title: 'Zero style leaks',
    description:
      'Hashed CSS modules (rct_*) keep Tailwind utilities, resets, and CSS-in-JS completely untouched.',
  },
  {
    icon: Type,
    badge: 'Layout',
    title: 'Multi-line + Weights',
    description:
      'Real SVG <tspan> line breaks with fontWeight, fontStyle, alignment, and display-font fallback.',
  },
  {
    icon: Layers,
    badge: 'Filters',
    title: 'Layered SVG shadows',
    description:
      'Stack ShadowConfig[] arrays for crisp 3D extrusion or smooth multi-radius neon bloom.',
  },
  {
    icon: Palette,
    badge: 'Color',
    title: 'Linear & radial gradients',
    description:
      'Custom angles, stop offsets, and smooth gradient motion honoring prefers-reduced-motion.',
  },
  {
    icon: Move3D,
    badge: 'Bounds',
    title: 'Clip-free transforms',
    description:
      'Exact corner-transformed viewBox math prevents clipping on rotated or skewed headlines.',
  },
  {
    icon: Download,
    badge: 'Export',
    title: 'SVG & PNG export',
    description:
      'Built-in forwardRef helpers to copy markup or download font-embedded SVGs and 2× PNGs.',
  },
];

const codeSnippets = {
  quick: `import { CreativeText } from 'react-creative-text';

export function Hero() {
  return (
    <CreativeText
      fontFamily="Poppins"
      fontWeight={800}
      fontSize={64}
      lineHeight={1.08}
      gradient={{ colors: ['#0071e3', '#38bdf8', '#7c3aed'], angle: 120 }}
      strokeWidth={0}
      shadow={false}
    >
      {'Typography,\\nrendered cleanly.'}
    </CreativeText>
  );
}`,
  layered: `import { CreativeText } from 'react-creative-text';

export function EventBadge() {
  return (
    <CreativeText
      fontFamily="Anton"
      fontSize={64}
      color="#fef08a"
      strokeColor="#0f172a"
      strokeWidth={2}
      rotation={-3}
      skew={{ x: -5, y: 0 }}
      shadow={[
        { offsetX: 2, offsetY: 2, blur: 0, color: '#0f172a', opacity: 1 },
        { offsetX: 4, offsetY: 4, blur: 0, color: '#0f172a', opacity: 0.9 },
        { offsetX: 6, offsetY: 6, blur: 0, color: '#0f172a', opacity: 0.8 },
      ]}
    >
      {"DEVCONF '27"}
    </CreativeText>
  );
}`,
  export: `import { useRef } from 'react';
import {
  CreativeText,
  downloadCreativeTextSvg,
  downloadCreativeTextPng,
  copyCreativeTextSvg,
} from 'react-creative-text';

export function BrandWordmark() {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <>
      <CreativeText ref={ref} fontFamily="Poppins" fontWeight={900} fontSize={64}>
        KINETIC.
      </CreativeText>
      <button onClick={() => downloadCreativeTextSvg(ref.current, 'logo.svg')}>
        Download SVG
      </button>
      <button onClick={() => copyCreativeTextSvg(ref.current)}>Copy SVG</button>
      <button onClick={() => downloadCreativeTextPng(ref.current, { scale: 2 })}>
        Export PNG
      </button>
    </>
  );
}`,
};

const SHOWCASE_IDS = [
  'saas-hero',
  'changelog-release',
  'og-share-card',
  'conf-ticket',
  'onboarding-welcome',
  'brand-wordmark',
];

const HERO_METRICS = [
  { value: '1,000+', label: 'Google Fonts' },
  { value: '7.6 kB', label: 'Gzipped ESM' },
  { value: '33', label: 'Typed Props' },
  { value: `${REAL_WORLD_EXAMPLES.length}`, label: 'Real-World UIs' },
];

export function HomePage() {
  const navigate = useNavigate();
  const [installCopied, setInstallCopied] = useState(false);

  const featuredShowcase = SHOWCASE_IDS.map((id) =>
    REAL_WORLD_EXAMPLES.find((item) => item.id === id)
  ).filter((x): x is NonNullable<typeof x> => Boolean(x));

  const copyInstall = async () => {
    try {
      await navigator.clipboard.writeText('npm install react-creative-text');
      setInstallCopied(true);
      toast.success('Install command copied');
      window.setTimeout(() => setInstallCopied(false), 1800);
    } catch {
      toast.error('Clipboard unavailable');
    }
  };

  return (
    <div className="flex min-h-0 w-full min-w-0 flex-col">
      {/* macOS Sequoia Ambient Hero */}
      <section className="mac-hero-surface border-b border-[var(--hairline)]">
        <div className="mx-auto max-w-[1200px] px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14">
          <div className="mx-auto max-w-3xl text-center">
            <Stack
              direction="column"
              alignItems="center"
              spacing={14}
              className="mb-3"
            >
              <LogoMark size="xl" />
              <Badge variant="secondary" pill size="md" className="gap-1.5 shadow-[var(--mac-shadow-xs)]">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-success"
                  aria-hidden="true"
                />
                v{PACKAGE_VERSION} · Dual ESM/CJS · Zero runtime dependencies
              </Badge>
            </Stack>

            <div className="mx-auto mt-2 max-w-2xl">
              <CreativeText
                fontFamily="Poppins"
                fontWeight={800}
                fontSize={62}
                lineHeight={1.06}
                gradient={{
                  colors: ['#0071e3', '#0ea5e9', '#6366f1'],
                  angle: 115,
                }}
                strokeWidth={0}
                shadow={false}
                aria-label="Typography, rendered cleanly."
              >
                {'Typography,\nrendered cleanly.'}
              </CreativeText>
            </div>

            <Heading as="h1" className="visually-hidden">
              React Creative Text — Production SVG Typography for React
            </Heading>

            <Paragraph
              size="md"
              className="mx-auto mt-3 max-w-xl text-balance text-[15px] leading-relaxed text-muted-foreground sm:text-base"
            >
              A lightweight React SVG text component with Google Fonts,
              multi-line layout, layered shadows, animated gradients, clip-free
              transforms, and standalone vector export.
            </Paragraph>

            <Stack
              direction="row"
              flexWrap="wrap"
              justifyContent="center"
              alignItems="center"
              spacing={10}
              className="mt-6"
            >
              <LinkButton
                to="/getting-started"
                variant="primary"
                size="lg"
                rounded
                className="gap-1 px-5"
              >
                <LinkText>Get Started</LinkText>
                <LinkIcon>
                  <ChevronRight aria-hidden="true" />
                </LinkIcon>
              </LinkButton>

              <Button
                type="button"
                variant="outline"
                size="lg"
                rounded
                onClick={copyInstall}
                className="gap-2 px-4 font-mono text-xs"
              >
                <ButtonIcon>
                  {installCopied ? (
                    <Check className="text-success" aria-hidden="true" />
                  ) : (
                    <Copy className="opacity-65" aria-hidden="true" />
                  )}
                </ButtonIcon>
                <ButtonText>npm install react-creative-text</ButtonText>
              </Button>

              <LinkButton
                to="/examples"
                variant="ghost"
                size="lg"
                rounded
                className="gap-1 px-4"
              >
                <LinkText>Examples</LinkText>
                <LinkIcon>
                  <ArrowRight aria-hidden="true" />
                </LinkIcon>
              </LinkButton>
            </Stack>

            {/* Compact macOS Stats Strip */}
            <div className="mx-auto mt-8 grid max-w-2xl grid-cols-2 gap-2.5 sm:grid-cols-4">
              {HERO_METRICS.map((stat) => (
                <Card
                  key={stat.label}
                  className="bg-card/75 backdrop-blur-md shadow-[var(--mac-shadow-xs)]"
                >
                  <CardContent className="flex flex-col items-center px-3 py-3 text-center sm:px-3 sm:py-3">
                    <Heading
                      as="h3"
                      className="text-lg font-bold tabular-nums tracking-tight text-foreground sm:text-xl"
                    >
                      {stat.value}
                    </Heading>
                    <Text
                      size="xs"
                      variant="secondary"
                      className="text-[11px] font-medium text-muted-foreground"
                    >
                      {stat.label}
                    </Text>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="mt-10">
            <EnhancedInteractiveDemo />
          </div>
        </div>
      </section>

      {/* Real-World UI Showcase */}
      <section className="border-b border-[var(--hairline)] bg-card/35 py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] space-y-8 px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeader variant="transparent" size="lg" className="p-0">
              <SectionHeaderTitle>Built for real interfaces</SectionHeaderTitle>
              <SectionHeaderSubTitle className="max-w-xl">
                Product heroes, macOS update sheets, social cards, event passes,
                dashboards, and exportable wordmarks — never gimmick word art.
              </SectionHeaderSubTitle>
            </SectionHeader>
            <LinkButton
              to="/examples"
              variant="outline"
              size="sm"
              rounded
              className="shrink-0 gap-1"
            >
              <LinkText>View all {REAL_WORLD_EXAMPLES.length} examples</LinkText>
              <LinkIcon>
                <ArrowRight aria-hidden="true" />
              </LinkIcon>
            </LinkButton>
          </div>

          <Stack direction="row" flexWrap="wrap" alignItems="center" spacing={8}>
            {REAL_WORLD_CATEGORIES.filter((c) => c !== 'All').map((cat) => (
              <LinkButton
                key={cat}
                to={`/examples?category=${encodeURIComponent(cat)}`}
                variant="outline"
                size="xs"
                rounded
                className="text-muted-foreground hover:text-foreground"
              >
                <LinkText>{cat}</LinkText>
              </LinkButton>
            ))}
          </Stack>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {featuredShowcase.map((item) => (
              <Card
                key={item.id}
                className="mac-window group flex flex-col overflow-hidden transition-shadow hover:shadow-[var(--mac-shadow-lg)]"
              >
                <div className="mac-window-bar">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="mac-traffic-dot mac-traffic-inactive mac-traffic-red h-2.5 w-2.5" />
                    <span className="mac-traffic-dot mac-traffic-inactive mac-traffic-yellow h-2.5 w-2.5" />
                    <span className="mac-traffic-dot mac-traffic-inactive mac-traffic-green h-2.5 w-2.5" />
                  </div>
                  <Text
                    size="xs"
                    variant="secondary"
                    className="truncate font-mono text-[10.5px] text-muted-foreground"
                  >
                    {item.filename}
                  </Text>
                  <Button
                    type="button"
                    variant="link"
                    size="xs"
                    onClick={() =>
                      navigate(
                        `/?example=${encodeURIComponent(item.id)}#playground`
                      )
                    }
                    className="h-auto p-0 text-[11px] font-medium"
                  >
                    Studio
                  </Button>
                </div>
                <div className="aspect-[16/10] w-full overflow-hidden border-b border-[var(--hairline)]">
                  <RealWorldMockup example={item} />
                </div>
                <CardContent className="flex flex-1 flex-col gap-1.5 p-3.5 sm:p-4">
                  <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent="between"
                    spacing={8}
                  >
                    <Text
                      strong
                      size="sm"
                      className="truncate font-semibold text-foreground"
                    >
                      {item.title}
                    </Text>
                    <Badge variant="secondary" size="sm" className="shrink-0 text-[9.5px]">
                      {item.category}
                    </Badge>
                  </Stack>
                  <Text
                    size="xs"
                    variant="secondary"
                    className="line-clamp-2 leading-relaxed text-muted-foreground"
                  >
                    {item.subtitle}
                  </Text>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Engineered for Production Bento */}
      <section className="border-b border-[var(--hairline)] py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] space-y-8 px-4 sm:px-6">
          <SectionHeader variant="transparent" size="lg" className="p-0">
            <SectionHeaderTitle>Engineered for production</SectionHeaderTitle>
            <SectionHeaderSubTitle className="max-w-xl">
              Zero global resets, strict TypeScript declarations, SSR-safe
              rendering, and 7.6 kB gzipped ESM output.
            </SectionHeaderSubTitle>
          </SectionHeader>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={feature.title}
                  className="docs-card transition-shadow hover:shadow-[var(--mac-shadow-md)]"
                >
                  <CardHeader className="pb-2">
                    <Stack
                      direction="row"
                      alignItems="center"
                      justifyContent="between"
                      spacing={8}
                      className="mb-1.5"
                    >
                      <Box
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                        rounded
                        className="h-9 w-9 bg-primary-soft text-primary"
                      >
                        <Icon
                          className="h-4 w-4"
                          strokeWidth={1.9}
                          aria-hidden="true"
                        />
                      </Box>
                      <Badge variant="secondary" size="sm" pill className="text-[10px]">
                        {feature.badge}
                      </Badge>
                    </Stack>
                    <CardTitle className="text-[15px]">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Paragraph
                      size="xs"
                      className="text-[13px] leading-relaxed text-muted-foreground"
                    >
                      {feature.description}
                    </Paragraph>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quick Start Code Tabs */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-[920px] space-y-6 px-4 sm:px-6">
          <SectionHeader
            variant="transparent"
            size="lg"
            align="center"
            className="p-0"
          >
            <SectionHeaderTitle>Quick Start</SectionHeaderTitle>
            <SectionHeaderSubTitle>
              Styles inject automatically from the JS entry — no CSS import
              required in Vite or Webpack.
            </SectionHeaderSubTitle>
          </SectionHeader>

          <Tabs
            size="sm"
            aria-label="Usage snippets"
            bodyStyles={{
              border: 'none',
              background: 'transparent',
              boxShadow: 'none',
              borderRadius: 0,
              overflow: 'visible',
            }}
          >
            <Tab label="Hero Headline" value="quick" className="p-0 pt-2">
              <SyntaxHighlighter
                language="tsx"
                title="Hero.tsx"
                code={codeSnippets.quick}
              />
            </Tab>
            <Tab label="3D Layered Shadow" value="layered" className="p-0 pt-2">
              <SyntaxHighlighter
                language="tsx"
                title="EventBadge.tsx"
                code={codeSnippets.layered}
              />
            </Tab>
            <Tab label="SVG & PNG Export" value="export" className="p-0 pt-2">
              <SyntaxHighlighter
                language="tsx"
                title="BrandWordmark.tsx"
                code={codeSnippets.export}
              />
            </Tab>
          </Tabs>
        </div>
      </section>

      {/* Bottom macOS Banner CTA */}
      <section className="pb-16 sm:pb-20">
        <div className="mx-auto max-w-[920px] px-4 sm:px-6">
          <Banner size="md" className="shadow-[var(--mac-shadow-md)]">
            <div className="flex w-full flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0 flex-1">
                <BannerTitle>Ready to ship sharper typography?</BannerTitle>
                <BannerSubTitle>
                  Install react-creative-text v{PACKAGE_VERSION} or explore all{' '}
                  {REAL_WORLD_EXAMPLES.length} real-world UI recipes.
                </BannerSubTitle>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-2">
                <LinkButton
                  to="/examples"
                  variant="outline"
                  size="sm"
                  rounded
                >
                  <LinkText>Browse Examples</LinkText>
                </LinkButton>
                <LinkButton
                  to="/getting-started"
                  variant="primary"
                  size="sm"
                  rounded
                >
                  <LinkText>Read Docs</LinkText>
                </LinkButton>
              </div>
            </div>
          </Banner>
        </div>
      </section>
    </div>
  );
}
