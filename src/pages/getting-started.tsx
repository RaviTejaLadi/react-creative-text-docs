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
            Get up and running with React Creative Text in just a few minutes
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
                  language="tsx"
                  code={` npm install react-creative-text`}
                />
              </Tab>
              <Tab label="yarn" value="yarn">
                <SyntaxHighlighter
                  language="tsx"
                  code={`yarn add react-creative-text`}
                />
              </Tab>
              <Tab label="pnpm" value="pnpm">
                <SyntaxHighlighter
                  language="tsx"
                  code={`pnpm add react-creative-text`}
                />
              </Tab>
            </Tabs>
          </CardContent>
        </Card>

        <Card className="docs-card overflow-hidden">
          <CardHeader>
            <CardTitle>Basic Usage</CardTitle>
            <CardDescription>
              Import and use the CreativeText component in your React
              application
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <h4 className="text-sm font-medium">Import the component</h4>
              <SyntaxHighlighter
                language="tsx"
                code={` import  CreativeText  from 'react-creative-text';`}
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
      shadow={true}
    >
      Hello World!
    </CreativeText>
  );
}`}
              />
            </div>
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
                  ^16.8.0 or higher
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Badge variant="outline">TypeScript</Badge>
                <span className="text-sm text-muted-foreground">
                  Optional, but recommended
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
            <CardTitle>Next Steps</CardTitle>
            <CardDescription>
              Explore the full potential of React Creative Text
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <h4 className="font-medium">API Reference</h4>
                <p className="text-sm text-muted-foreground">
                  Learn about all available props and customization options
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-medium">Examples</h4>
                <p className="text-sm text-muted-foreground">
                  See interactive examples and copy ready-to-use code
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
