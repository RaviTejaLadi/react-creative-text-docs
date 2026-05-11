import { Link } from 'react-router-dom';
import {
  ChevronRight,
  Download,
  Zap,
  Palette,
  Code,
  Sparkles,
} from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import EnhancedInteractiveDemo from '../features/Playground/components/EnhancedInteractiveDemo';
import { Button } from '@/components/ui/button';
import { SyntaxHighlighter } from '@/components/SyntaxHighLighter/SyntaxHighLighter';

const features = [
  {
    icon: <Palette className="h-6 w-6" />,
    title: 'Rich Customization',
    description: 'Full control over colors, strokes, shadows, and typography',
  },
  {
    icon: <Zap className="h-6 w-6" />,
    title: 'Google Fonts Integration',
    description: 'Seamlessly load and use any Google Font family',
  },
  {
    icon: <Code className="h-6 w-6" />,
    title: 'TypeScript Ready',
    description: 'Built with TypeScript for excellent developer experience',
  },
];

export function HomePage() {
  return (
    <div className="flex flex-col min-h-screen w-full">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-aurora">
        <div className="absolute inset-0 bg-grid mask-fade-b opacity-40 pointer-events-none" />
        <div className="container relative mx-auto px-4 py-24 sm:px-6 lg:px-8">
          <div className="text-center animate-fade-in-up">
            <div className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/60 px-4 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur-md shadow-soft">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              <span>v1.2 — Now with 1000+ Google Fonts</span>
            </div>

            <h1 className="mt-6 font-display text-5xl font-bold tracking-tight text-foreground sm:text-7xl">
              Create Stunning
              <span className="block text-gradient">Text Effects</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
              A powerful React component for creating beautiful, customizable
              text with SVG. Support for Google Fonts, strokes, shadows,
              1000+ fonts and more.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="btn-glow shadow-glow">
                <Link to="/getting-started" className="flex items-center gap-2">
                  Get Started
                  <ChevronRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="font-mono">
                <Link
                  to="https://www.npmjs.com/package/react-creative-text?activeTab=readme"
                  target="_blank"
                  className="flex items-center gap-2"
                >
                  <Download className="mr-1 h-4 w-4" />
                  npm install react-creative-text
                </Link>
              </Button>
            </div>
          </div>
          {/* Interactive Demo */}
          <EnhancedInteractiveDemo />
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Why Choose{' '}
              <span className="text-gradient">React Creative Text?</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              Powerful features designed for modern React applications
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="card-elevated group relative overflow-hidden"
              >
                <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-primary/10 blur-3xl transition-opacity duration-500 group-hover:opacity-100 opacity-60" />
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                      {feature.icon}
                    </div>
                    <CardTitle className="text-xl font-display">
                      {feature.title}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Code Preview Section */}
      <section className="relative py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Simple to <span className="text-gradient">Use</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              Get started with just a few lines of code
            </p>
          </div>

          <div className="mt-12 max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute -inset-px rounded-xl bg-gradient-animated opacity-40 blur" />
              <Card className="relative card-elevated">
                <CardContent className="p-2">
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
      shadow={true}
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
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden bg-mesh py-24">
        <div className="absolute inset-0 bg-grid mask-fade-b opacity-30 pointer-events-none" />
        <div className="container relative mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            Ready to Create{' '}
            <span className="text-gradient">Amazing Text Effects?</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Join thousands of developers using React Creative Text in production
          </p>
          <div className="mt-8">
            <Button size="lg" className="btn-glow shadow-glow" asChild>
              <Link to="/getting-started" className="flex items-center gap-2">
                Start Building Now
                <ChevronRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="mt-10 text-center">
            <p className="text-sm text-muted-foreground">
              Built with React, TypeScript, and creative passion.
              <br />
              Experiment, create, and bring your text to life.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
