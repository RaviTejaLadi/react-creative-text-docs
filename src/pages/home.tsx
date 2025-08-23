import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Download, Star, Zap, Palette, Code } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import TextStyle from '@/components/text-style-demo';

const googleFontFamilies = [
  'Pacifico',
  'Fredoka One',
  'Righteous',
  'Monoton',
  'Creepster',
  'Bungee',
  'Shadows Into Light',
  'Permanent Marker',
];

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
  const [selectedFont, setSelectedFont] = useState('Pacifico');

  return (
    <div className="flex flex-col min-h-screen w-full">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 dark:from-purple-950 dark:via-blue-950 dark:to-indigo-950">
        <div className="absolute inset-0 bg-black/20" />
        <div className="container relative mx-auto px-4 py-24 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge variant="secondary" className="mb-4">
              <Star className="mr-1 h-3 w-3" />
              React Creative Text v1.0.0
            </Badge>

            <h1 className="text-5xl font-bold tracking-tight text-white sm:text-7xl">
              Create Stunning
              <span className="block bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                Text Effects
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-300">
              A powerful React component for creating beautiful, customizable
              text with SVG. Support for Google Fonts, strokes, shadows, 1000+
              fonts and more.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link to="/getting-started">
                  Get Started
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline">
                <Download className="mr-2 h-4 w-4" />
                npm install react-creative-text
              </Button>
            </div>
          </div>

          {/* Interactive Demo */}
          <div className="mt-16">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-white mb-2">
                Interactive Demo
              </h2>
              <p className="text-gray-300">Try different Google Fonts</p>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
              <div className="mb-6 text-center">
                <TextStyle
                  fontFamily={selectedFont}
                  fontSize="60px"
                  color="white"
                  strokeColor="rgba(0,0,0,0.8)"
                  strokeWidth={4}
                  shadow={true}
                >
                  Creative Text
                </TextStyle>
              </div>

              <div className="flex flex-wrap gap-2 justify-center">
                {googleFontFamilies.map((font) => (
                  <Button
                    key={font}
                    variant={selectedFont === font ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedFont(font)}
                    className="text-xs"
                  >
                    {font}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Why Choose React Creative Text?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              Powerful features designed for modern React applications
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <Card key={index} className="relative overflow-hidden">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                      {feature.icon}
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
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
      <section className="py-24 bg-muted/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Simple to Use
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              Get started with just a few lines of code
            </p>
          </div>

          <div className="mt-12 max-w-4xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-mono">
                  Example Usage
                </CardTitle>
              </CardHeader>
              <CardContent>
                <pre className="text-sm overflow-x-auto">
                  <code className="text-muted-foreground">{`import TextStyle from 'react-creative-text';

function App() {
  return (
    <TextStyle
      fontFamily="Pacifico"
      fontSize="72px"
      color="white"
      strokeColor="black"
      strokeWidth={8}
      shadow={true}
    >
      Beautiful Text
    </TextStyle>
  );
}`}</code>
                </pre>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-purple-600 to-indigo-600 dark:from-purple-700 dark:to-indigo-700">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Ready to Create Amazing Text Effects?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-200">
            Join thousands of developers using React Creative Text in production
          </p>
          <div className="mt-8">
            <Button size="lg" variant="secondary" asChild>
              <Link to="/getting-started">
                Start Building Now
                <ChevronRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
