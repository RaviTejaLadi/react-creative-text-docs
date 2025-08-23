import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

const props = [
  {
    name: 'children',
    type: 'string',
    required: true,
    default: '-',
    description: 'The text content to display',
  },
  {
    name: 'fontFamily',
    type: 'string',
    required: false,
    default: '"Pacifico"',
    description: 'Google Font family name to use',
  },
  {
    name: 'fontSize',
    type: 'number | string',
    required: false,
    default: '"72px"',
    description: 'Size of the text (CSS units supported)',
  },
  {
    name: 'color',
    type: 'string',
    required: false,
    default: '"white"',
    description: 'Fill color of the text (CSS color values)',
  },
  {
    name: 'strokeColor',
    type: 'string',
    required: false,
    default: '"black"',
    description: 'Stroke/outline color of the text',
  },
  {
    name: 'strokeWidth',
    type: 'number',
    required: false,
    default: '8',
    description: 'Width of the text stroke in pixels',
  },
  {
    name: 'shadow',
    type: 'boolean',
    required: false,
    default: 'true',
    description: 'Whether to apply drop shadow effect',
  },
  {
    name: 'className',
    type: 'string',
    required: false,
    default: '""',
    description: 'Additional CSS classes to apply',
  },
];

const examples = [
  {
    title: 'Basic Text',
    code: `<TextStyle>
  Hello World
</TextStyle>`,
    description: 'Simple text with default styling',
  },
  {
    title: 'Custom Font',
    code: `<TextStyle fontFamily="Righteous">
  Custom Font
</TextStyle>`,
    description: 'Using a different Google Font',
  },
  {
    title: 'Colorful Text',
    code: `<TextStyle
  color="#ff6b6b"
  strokeColor="#4ecdc4"
  strokeWidth={6}
>
  Colorful Text
</TextStyle>`,
    description: 'Custom colors and stroke width',
  },
  {
    title: 'Large Text',
    code: `<TextStyle
  fontSize="120px"
  fontFamily="Bungee"
  shadow={false}
>
  BIG TEXT
</TextStyle>`,
    description: 'Large text without shadow',
  },
];

export function APIReferencePage() {
  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8 max-w-6xl">
      <div className="space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            API Reference
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Complete documentation for the TextStyle component
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>TextStyle Component</CardTitle>
            <CardDescription>
              The main component for creating stylized text with SVG rendering
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-3">Import</h3>
                <div className="bg-muted rounded-lg p-4">
                  <code className="text-sm">
                    import TextStyle from 'react-creative-text';
                  </code>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-3">Props</h3>
                <div className="rounded-lg border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Prop</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Required</TableHead>
                        <TableHead>Default</TableHead>
                        <TableHead>Description</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {props.map((prop) => (
                        <TableRow key={prop.name}>
                          <TableCell className="font-mono font-medium">
                            {prop.name}
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant="outline"
                              className="font-mono text-xs"
                            >
                              {prop.type}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            {prop.required ? (
                              <Badge variant="destructive" className="text-xs">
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
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>TypeScript Interface</CardTitle>
            <CardDescription>
              Full TypeScript definition for the component props
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="bg-muted rounded-lg p-4">
              <pre className="text-sm overflow-x-auto">
                <code>{`interface TextStyleProps {
  children: string;
  fontFamily?: string;
  fontSize?: number | string;
  color?: string;
  strokeColor?: string;
  strokeWidth?: number;
  shadow?: boolean;
  className?: string;
}`}</code>
              </pre>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6 md:grid-cols-2">
          {examples.map((example, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle className="text-lg">{example.title}</CardTitle>
                <CardDescription>{example.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-muted rounded-lg p-4">
                  <pre className="text-sm overflow-x-auto">
                    <code>{example.code}</code>
                  </pre>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Font Loading</CardTitle>
            <CardDescription>
              How Google Fonts are loaded and managed
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <h4 className="font-medium">Automatic Font Loading</h4>
              <p className="text-sm text-muted-foreground">
                When you specify a{' '}
                <code className="bg-muted px-1 rounded">fontFamily</code>, the
                component automatically loads the font from Google Fonts if it's
                not already available.
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="font-medium">Font Cleanup</h4>
              <p className="text-sm text-muted-foreground">
                Font stylesheets are automatically removed when the component
                unmounts to prevent memory leaks and duplicate font loads.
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
