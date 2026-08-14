import { Link } from 'react-router-dom';
import {
  ChevronRight,
  Download,
  Zap,
  Palette,
  Code,
  Sparkles,
  Shield,
} from 'lucide-react';
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from 'kalki-ui';
import EnhancedInteractiveDemo from '../features/Playground/components/EnhancedInteractiveDemo';
import { SyntaxHighlighter } from '@/components/SyntaxHighLighter/SyntaxHighLighter';
import { NPM_URL } from '@/lib/site';

const features = [
  {
    icon: Shield,
    title: 'Isolated styles',
    description:
      'CSS modules with hashed class names — no global resets, no Tailwind collisions',
  },
  {
    icon: Palette,
    title: 'Rich customization',
    description: 'Strokes, shadows, gradients, rotation, skew, and typography controls',
  },
  {
    icon: Zap,
    title: 'Google Fonts',
    description: 'On-demand loading with caching; system fonts are never fetched',
  },
  {
    icon: Code,
    title: 'TypeScript + JSDoc',
    description: 'Full types and prop docs in your editor IntelliSense',
  },
];

export function HomePage() {
  return (
    <div className="flex min-h-0 w-full min-w-0 flex-col">
      <section className="relative w-full overflow-x-clip border-b border-border/60">
        <div className="pointer-events-none absolute inset-0 bg-grid mask-fade-b opacity-40" />
        <div className="container relative py-16 sm:py-20 md:py-28">
          <div className="mx-auto max-w-3xl text-center animate-fade-in-up">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3 py-1.5 text-xs font-medium text-muted-foreground shadow-sm backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              <span>v1.3 — Isolated styles, Vite build</span>
            </div>

            <h1 className="mt-6 text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl md:text-6xl">
              Create Stunning
              <span className="mt-1 block text-gradient">Text Effects</span>
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-balance text-base font-medium text-muted-foreground sm:text-lg">
              SVG text for React with Google Fonts, strokes, shadows, and
              animations. Works with Tailwind, plain CSS, and CSS-in-JS without
              leaking styles into your app.
            </p>

            <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <Link to="/getting-started" className="w-full sm:w-auto">
                <Button size="lg" className="w-full">
                  Get Started
                  <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              </Link>
              <a
                href={NPM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto"
              >
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full font-mono text-xs sm:text-sm"
                >
                  <Download className="mr-1 h-4 w-4 shrink-0" />
                  <span className="truncate">npm install react-creative-text</span>
                </Button>
              </a>
            </div>
          </div>
          <EnhancedInteractiveDemo />
        </div>
      </section>

      <section className="section-muted">
        <div className="container relative py-16 sm:py-20">
          <div className="mb-10 max-w-2xl sm:mb-12">
            <p className="mb-3 inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
              Why React Creative Text
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Built for modern React apps
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
              Production-ready SVG typography that composes with your existing
              styling stack.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={feature.title}
                  className="h-full border-border/80 bg-card shadow-none transition-shadow hover:shadow-sm"
                >
                  <CardHeader className="space-y-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-muted/60 text-foreground">
                      <Icon className="size-4" strokeWidth={1.75} />
                    </div>
                    <CardTitle className="text-left text-base font-semibold tracking-tight text-foreground">
                      {feature.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-sm leading-relaxed">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative py-16 sm:py-20">
        <div className="container">
          <div className="mb-10 max-w-2xl sm:mb-12">
            <p className="mb-3 inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
              Usage
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Simple to use
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
              Import the component — styles load automatically. No separate CSS
              import required in most bundlers.
            </p>
          </div>

          <div className="mx-auto min-w-0 max-w-4xl">
            <Card className="docs-card overflow-hidden">
              <CardContent className="min-w-0 p-2 sm:p-4">
                <SyntaxHighlighter
                  language="tsx"
                  code={`import { CreativeText } from 'react-creative-text';

function App() {
  return (
    <CreativeText
      fontFamily="Pacifico"
      fontSize="72px"
      color="white"
      strokeColor="black"
      strokeWidth={8}
      shadow
      className="mt-4"
    >
      Beautiful Text
    </CreativeText>
  );
}`}
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="section-muted">
        <div className="container relative py-16 text-center sm:py-20">
          <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
            Ready to create amazing text effects?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground sm:text-lg">
            Install the package and start styling SVG text in minutes
          </p>
          <div className="mt-8">
            <Link to="/getting-started">
              <Button size="lg">
                Start Building Now
                <ChevronRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
