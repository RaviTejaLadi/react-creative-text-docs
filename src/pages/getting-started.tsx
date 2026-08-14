import { Link } from 'react-router-dom';
import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Tab,
  Tabs,
} from 'kalki-ui';
import { SyntaxHighlighter } from '@/components/SyntaxHighLighter/SyntaxHighLighter';

export function GettingStartedPage() {
  return (
    <div className="container max-w-4xl py-10 sm:py-12">
      <div className="space-y-6 sm:space-y-8">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Getting Started
          </h1>
          <p className="mt-3 text-base text-muted-foreground sm:mt-4 sm:text-lg">
            Install react-creative-text v1.3 and render stylized SVG text in a
            few lines
          </p>
        </div>

        <Card className="docs-card overflow-hidden">
          <CardHeader>
            <CardTitle>Installation</CardTitle>
            <CardDescription>
              Install the package using your preferred package manager
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs variant="light" size="sm" className="w-full p-0">
              <Tab label="npm" value="npm">
                <SyntaxHighlighter
                  language="bash"
                  code={`npm install react-creative-text`}
                />
              </Tab>
              <Tab label="yarn" value="yarn">
                <SyntaxHighlighter
                  language="bash"
                  code={`yarn add react-creative-text`}
                />
              </Tab>
              <Tab label="pnpm" value="pnpm">
                <SyntaxHighlighter
                  language="bash"
                  code={`pnpm add react-creative-text`}
                />
              </Tab>
            </Tabs>
          </CardContent>
        </Card>

        <Card className="docs-card overflow-hidden">
          <CardHeader>
            <CardTitle>Basic usage</CardTitle>
            <CardDescription>
              Named and default imports both work. Styles are injected from the
              package entry — no separate CSS import is required in Vite,
              Webpack, or most bundlers.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <h4 className="text-sm font-medium">Import</h4>
              <SyntaxHighlighter
                language="tsx"
                code={`import { CreativeText } from 'react-creative-text';
// or: import CreativeText from 'react-creative-text';`}
              />
            </div>

            <div className="space-y-2">
              <h4 className="text-sm font-medium">Use in your component</h4>
              <SyntaxHighlighter
                language="tsx"
                code={`function App() {
  return (
    <CreativeText
      fontFamily="Pacifico"
      fontSize="72px"
      color="white"
      strokeColor="black"
      strokeWidth={8}
      shadow
    >
      Hello World!
    </CreativeText>
  );
}`}
              />
            </div>
          </CardContent>
        </Card>

        <Card className="docs-card overflow-hidden">
          <CardHeader>
            <CardTitle>Styles stay in the component</CardTitle>
            <CardDescription>
              Package CSS uses hashed <code className="text-xs">rct_*</code>{' '}
              classes and unique keyframes. It does not reset your app or clash
              with Tailwind utilities like <code className="text-xs">animate-bounce</code>.
              Compose with <code className="text-xs">className</code> and{' '}
              <code className="text-xs">style</code>.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <SyntaxHighlighter
              language="tsx"
              code={`{/* Tailwind */}
<CreativeText
  fontFamily="Pacifico"
  fontSize="72px"
  color="white"
  className="mt-4 drop-shadow-xl hover:scale-105 transition-transform"
>
  Hello World!
</CreativeText>

{/* Inline / CSS-in-JS style prop */}
<CreativeText
  fontFamily="Righteous"
  fontSize="64px"
  style={{ maxWidth: 720 }}
>
  Custom layout
</CreativeText>`}
            />
          </CardContent>
        </Card>

        <Card className="docs-card overflow-hidden">
          <CardHeader>
            <CardTitle>Optional CSS import</CardTitle>
            <CardDescription>
              Only needed if your bundler or SSR setup does not pick up CSS from
              the JS entry (for example some Next.js App Router setups).
            </CardDescription>
          </CardHeader>
          <CardContent>
            <SyntaxHighlighter
              language="ts"
              code={`import 'react-creative-text/styles.css';
// legacy path still works:
// import 'react-creative-text/dist/index.css';`}
            />
          </CardContent>
        </Card>

        <Card className="docs-card">
          <CardHeader>
            <CardTitle>Requirements</CardTitle>
            <CardDescription>
              Make sure your environment meets these requirements
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Badge variant="outline">React</Badge>
                <span className="text-sm text-muted-foreground">
                  18.0.0 or higher (peer dependency)
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Badge variant="outline">TypeScript</Badge>
                <span className="text-sm text-muted-foreground">
                  Optional — types and JSDoc ship with the package
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Badge variant="outline">Modern Browser</Badge>
                <span className="text-sm text-muted-foreground">
                  SVG support required
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="docs-card">
          <CardHeader>
            <CardTitle>Next steps</CardTitle>
            <CardDescription>
              Explore the full potential of React Creative Text
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Link
                to="/api-reference"
                className="space-y-2 rounded-lg border border-border/80 p-4 transition-colors hover:bg-muted/40"
              >
                <h4 className="font-medium">API Reference</h4>
                <p className="text-sm text-muted-foreground">
                  All props, defaults, and TypeScript interfaces
                </p>
              </Link>
              <Link
                to="/examples"
                className="space-y-2 rounded-lg border border-border/80 p-4 transition-colors hover:bg-muted/40"
              >
                <h4 className="font-medium">Examples</h4>
                <p className="text-sm text-muted-foreground">
                  Interactive presets and copy-ready code
                </p>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
