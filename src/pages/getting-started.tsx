import { Copy } from 'lucide-react';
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
import { toast } from 'sonner';

const copyToClipboard = (text: string) => {
  navigator.clipboard.writeText(text);
  toast.success('Copied to clipboard!');
};

export function GettingStartedPage() {
  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8 max-w-4xl">
      <div className="space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Getting Started
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Get up and running with React Creative Text in just a few minutes
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Installation</CardTitle>
            <CardDescription>
              Install the package using your preferred package manager
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="npm" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="npm">npm</TabsTrigger>
                <TabsTrigger value="yarn">yarn</TabsTrigger>
                <TabsTrigger value="pnpm">pnpm</TabsTrigger>
              </TabsList>
              <TabsContent value="npm" className="space-y-2">
                <div className="flex items-center justify-between bg-muted rounded-lg p-4">
                  <code className="text-sm">
                    npm install react-creative-text
                  </code>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() =>
                      copyToClipboard('npm install react-creative-text')
                    }
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </TabsContent>
              <TabsContent value="yarn" className="space-y-2">
                <div className="flex items-center justify-between bg-muted rounded-lg p-4">
                  <code className="text-sm">yarn add react-creative-text</code>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() =>
                      copyToClipboard('yarn add react-creative-text')
                    }
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </TabsContent>
              <TabsContent value="pnpm" className="space-y-2">
                <div className="flex items-center justify-between bg-muted rounded-lg p-4">
                  <code className="text-sm">pnpm add react-creative-text</code>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() =>
                      copyToClipboard('pnpm add react-creative-text')
                    }
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Basic Usage</CardTitle>
            <CardDescription>
              Import and use the TextStyle component in your React application
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-medium">Import the component</h4>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() =>
                    copyToClipboard(
                      "import TextStyle from 'react-creative-text';"
                    )
                  }
                >
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
              <div className="bg-muted rounded-lg p-4">
                <code className="text-sm">
                  import TextStyle from 'react-creative-text';
                </code>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-medium">Use in your component</h4>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() =>
                    copyToClipboard(`function App() {
  return (
    <TextStyle
      fontFamily="Pacifico"
      fontSize="72px"
      color="white"
      strokeColor="black"
      strokeWidth={8}
      shadow={true}
    >
      Hello World!
    </TextStyle>
  );
}`)
                  }
                >
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
              <div className="bg-muted rounded-lg p-4">
                <pre className="text-sm overflow-x-auto">
                  <code>{`function App() {
  return (
    <TextStyle
      fontFamily="Pacifico"
      fontSize="72px"
      color="white"
      strokeColor="black"
      strokeWidth={8}
      shadow={true}
    >
      Hello World!
    </TextStyle>
  );
}`}</code>
                </pre>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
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

        <Card>
          <CardHeader>
            <CardTitle>Next Steps</CardTitle>
            <CardDescription>
              Explore the full potential of React Creative Text
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <h4 className="font-medium">📖 API Reference</h4>
                <p className="text-sm text-muted-foreground">
                  Learn about all available props and customization options
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-medium">🎨 Examples</h4>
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
