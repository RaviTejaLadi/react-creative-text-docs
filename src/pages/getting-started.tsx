import { useNavigate } from 'react-router-dom';
import { BookOpen, CheckCircle2, Info, LayoutGrid } from 'lucide-react';
import {
  Accordion,
  AccordionBody,
  AccordionHeader,
  AccordionItem,
  Alert,
  AlertBody,
  AlertHeader,
  Breadcrumb,
  BreadcrumbItem,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Code,
  Heading,
  ListGroupItem,
  ListGroups,
  Paragraph,
  SectionHeader,
  SectionHeaderSubTitle,
  SectionHeaderTitle,
  Stepper,
  Tab,
  Tabs,
} from 'kalki-ui';
import { SyntaxHighlighter } from '@/components/SyntaxHighLighter/SyntaxHighLighter';
import { REAL_WORLD_EXAMPLES } from '@/constants/real-world-examples';
import { PACKAGE_VERSION } from '@/lib/site';

export function GettingStartedPage() {
  const navigate = useNavigate();

  return (
    <div className="container max-w-4xl py-10 sm:py-12">
      <div className="space-y-8 sm:space-y-10">
        <Breadcrumb separator="chevron" size="sm">
          <BreadcrumbItem to="/">Home</BreadcrumbItem>
          <BreadcrumbItem active>Getting Started</BreadcrumbItem>
        </Breadcrumb>

        <SectionHeader variant="transparent" size="lg" className="max-w-2xl p-0">
          <SectionHeaderTitle className="text-3xl sm:text-4xl">
            Getting Started
          </SectionHeaderTitle>
          <SectionHeaderSubTitle className="text-[15px] leading-relaxed">
            Install <Code variant="primary">react-creative-text</Code> (v
            {PACKAGE_VERSION}) and ship accessible, isolated SVG typography in
            minutes.
          </SectionHeaderSubTitle>
        </SectionHeader>

        <Alert variant="info">
          <AlertHeader className="flex items-center gap-2">
            <Info className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Zero style leaks &amp; automatic CSS injection</span>
          </AlertHeader>
          <AlertBody>
            All package CSS is scoped under hashed{' '}
            <Code variant="info">rct_*</Code> classes with unique keyframes. It
            never resets global tags or collides with Tailwind utilities like{' '}
            <Code variant="secondary">animate-bounce</Code>. Dual ESM + CJS
            bundles work seamlessly across Vite, Next.js, Webpack, and Jest.
          </AlertBody>
        </Alert>

        <Card className="docs-card p-4 sm:p-6">
          <Stepper>
            <Stepper.Step
              step="1"
              title="Install the package"
              status="complete"
            >
              <Stepper.Description>
                Peer dependencies: React 18+ and react-dom 18+. Zero runtime
                dependencies.
              </Stepper.Description>
              <div className="mt-3">
                <Tabs
                  size="sm"
                  aria-label="Package manager installation commands"
                  bodyStyles={{
                    border: 'none',
                    background: 'transparent',
                    boxShadow: 'none',
                    borderRadius: 0,
                    overflow: 'visible',
                  }}
                >
                  <Tab label="npm" value="npm" className="p-0 pt-2">
                    <SyntaxHighlighter
                      language="bash"
                      code="npm install react-creative-text"
                    />
                  </Tab>
                  <Tab label="yarn" value="yarn" className="p-0 pt-2">
                    <SyntaxHighlighter
                      language="bash"
                      code="yarn add react-creative-text"
                    />
                  </Tab>
                  <Tab label="pnpm" value="pnpm" className="p-0 pt-2">
                    <SyntaxHighlighter
                      language="bash"
                      code="pnpm add react-creative-text"
                    />
                  </Tab>
                </Tabs>
              </div>
            </Stepper.Step>

            <Stepper.Step
              step="2"
              title="Render your first SVG headline"
              status="current"
            >
              <Stepper.Description>
                Both named and default imports work. Pass <Code>children</Code>{' '}
                as a string — use <Code>\n</Code> for crisp multi-line layouts.
              </Stepper.Description>
              <div className="mt-3">
                <SyntaxHighlighter
                  language="tsx"
                  title="App.tsx"
                  code={`import { CreativeText } from 'react-creative-text';

export function App() {
  return (
    <CreativeText
      fontFamily="Bungee"
      fontSize="clamp(2rem, 6vw, 4.5rem)"
      gradient={{
        colors: ['#38bdf8', '#818cf8', '#f472b6'],
        angle: 120,
        animated: true,
      }}
      strokeColor="#0f172a"
      strokeWidth={4}
      shadow
    >
      Hello World!
    </CreativeText>
  );
}`}
                />
              </div>
            </Stepper.Step>

            <Stepper.Step
              step="3"
              title="Compose with your styling stack"
              status="upcoming"
            >
              <Stepper.Description>
                Forward <Code>className</Code>, <Code>style</Code>,{' '}
                <Code>ref</Code>, and any standard <Code>div</Code> attributes
                directly to the root wrapper.
              </Stepper.Description>
              <div className="mt-3">
                <SyntaxHighlighter
                  language="tsx"
                  title="Styling.tsx"
                  code={`{/* Tailwind CSS */}
<CreativeText
  fontFamily="Pacifico"
  fontSize={64}
  color="#ffffff"
  className="mx-auto mt-6 transition-transform duration-300 hover:scale-105"
>
  Styled with Tailwind
</CreativeText>

{/* styled-components / Emotion / CSS Modules */}
<CreativeText
  fontFamily="Righteous"
  fontSize={56}
  style={{ maxWidth: 680 }}
  onClick={() => console.log('clicked')}
>
  Inline &amp; Interactive
</CreativeText>`}
                />
              </div>
            </Stepper.Step>

            <Stepper.Step
              step="4"
              title="Preload fonts &amp; export SVG / PNG"
              status="upcoming"
            >
              <Stepper.Description>
                Use the exported helper utilities to warm up Google Fonts or let
                users download vector SVG / high-DPI PNG assets from a React
                ref.
              </Stepper.Description>
              <div className="mt-3">
                <SyntaxHighlighter
                  language="tsx"
                  title="Exports.tsx"
                  code={`import { useRef } from 'react';
import {
  CreativeText,
  preloadFonts,
  downloadCreativeTextSvg,
  downloadCreativeTextPng,
} from 'react-creative-text';

// Preload hero fonts early
await preloadFonts(['Poppins', 'Bungee', 'Righteous'], { weights: [700] });

function Banner() {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <>
      <CreativeText ref={ref} fontFamily="Poppins" fontWeight={800} fontSize={72}>
        Brand Mark
      </CreativeText>
      <button onClick={() => downloadCreativeTextSvg(ref.current, 'brand.svg')}>
        Download SVG
      </button>
      <button onClick={() => downloadCreativeTextPng(ref.current, { scale: 2 })}>
        Download PNG
      </button>
    </>
  );
}`}
                />
              </div>
            </Stepper.Step>
          </Stepper>
        </Card>

        <Card className="docs-card">
          <CardHeader>
            <CardTitle>System Requirements</CardTitle>
            <CardDescription>
              Everything needed to run cleanly in production
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ListGroups size="sm">
              <ListGroupItem
                icon={<CheckCircle2 className="h-4 w-4 text-success" aria-hidden="true" />}
                label="React 18+"
                description="Fully compatible with React 18 & 19 (uses useId)."
              />
              <ListGroupItem
                icon={<CheckCircle2 className="h-4 w-4 text-success" aria-hidden="true" />}
                label="TypeScript Declarations"
                description="Bundled .d.ts types with complete JSDoc documentation."
              />
              <ListGroupItem
                icon={<CheckCircle2 className="h-4 w-4 text-success" aria-hidden="true" />}
                label="Node 18+ & Dual Bundles"
                description="Ships clean ESM (.js) and CommonJS (.cjs) outputs."
              />
            </ListGroups>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Heading as="h2" className="text-xl font-bold tracking-tight sm:text-2xl">
            Frequently Asked Questions
          </Heading>
          <Accordion type="single" defaultOpenKeys={['ssr']} size="md">
            <AccordionItem>
              <AccordionHeader eventKey="ssr">
                Does it work with Next.js App Router &amp; SSR?
              </AccordionHeader>
              <AccordionBody eventKey="ssr">
                <Paragraph size="sm" className="mb-3 text-sm leading-relaxed text-muted-foreground">
                  Yes. The component renders valid SVG markup during SSR without
                  accessing <Code>window</Code> or <Code>document</Code>. Font
                  loading and precise <Code>getBBox()</Code> measurement run on
                  the client after hydration. If your SSR setup skips CSS
                  imported by JS entries, add this once in your root layout:
                </Paragraph>
                <SyntaxHighlighter
                  language="ts"
                  title="app/layout.tsx"
                  code={`import 'react-creative-text/styles.css';`}
                />
              </AccordionBody>
            </AccordionItem>

            <AccordionItem>
              <AccordionHeader eventKey="weights">
                What happens if I pass fontWeight=&#123;700&#125; for a
                single-weight Google Font?
              </AccordionHeader>
              <AccordionBody eventKey="weights">
                <Paragraph size="sm" className="text-sm leading-relaxed text-muted-foreground">
                  Display fonts like <Code>Pacifico</Code>, <Code>Bangers</Code>
                  , or <Code>Bungee</Code> only publish weight 400 on Google
                  Fonts. <Code>loadFont</Code> automatically detects the HTTP
                  400 response and retries the base family stylesheet so your
                  text always renders cleanly without throwing errors.
                </Paragraph>
              </AccordionBody>
            </AccordionItem>

            <AccordionItem>
              <AccordionHeader eventKey="motion">
                How does prefers-reduced-motion work?
              </AccordionHeader>
              <AccordionBody eventKey="motion">
                <Paragraph size="sm" className="text-sm leading-relaxed text-muted-foreground">
                  Both the CSS keyframe animations (<Code>fade</Code>,{' '}
                  <Code>slide</Code>, <Code>pop</Code>, <Code>bounce</Code>,{' '}
                  <Code>float</Code>, <Code>glow</Code>, <Code>shimmer</Code>)
                  and animated SVG gradients (<Code>gradient.animated</Code>)
                  stop automatically when the user has reduced motion enabled in
                  their OS.
                </Paragraph>
              </AccordionBody>
            </AccordionItem>

            <AccordionItem>
              <AccordionHeader eventKey="cjs">
                Does CommonJS require(&apos;react-creative-text&apos;) work in
                Jest / Node?
              </AccordionHeader>
              <AccordionBody eventKey="cjs">
                <Paragraph size="sm" className="text-sm leading-relaxed text-muted-foreground">
                  Yes! The build strips bare CSS <Code>require()</Code> calls
                  from <Code>dist/index.cjs</Code> so raw Node.js and Jest tests
                  never crash on CSS syntax, while ESM bundlers continue
                  auto-loading <Code>dist/index.css</Code>.
                </Paragraph>
              </AccordionBody>
            </AccordionItem>
          </Accordion>
        </div>

        <Card className="docs-card">
          <CardHeader>
            <CardTitle className="text-base">Continue Exploring</CardTitle>
          </CardHeader>
          <CardContent>
            <ListGroups showArrows size="md">
              <ListGroupItem
                icon={<BookOpen className="h-4 w-4 text-primary" aria-hidden="true" />}
                label="API Reference"
                description="Search all 33 props, TypeScript types, helpers, and JSON configs."
                onClick={() => navigate('/api-reference')}
              />
              <ListGroupItem
                icon={<LayoutGrid className="h-4 w-4 text-primary" aria-hidden="true" />}
                label="Examples Gallery"
                description={`${REAL_WORLD_EXAMPLES.length} framed production UI mockups plus searchable style presets.`}
                onClick={() => navigate('/examples')}
              />
            </ListGroups>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
