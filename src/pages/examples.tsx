import { useState } from 'react';
import { Copy, Sparkles, Eye } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from 'kalki-ui';
import { SyntaxHighlighter } from '@/components/SyntaxHighLighter/SyntaxHighLighter';
import { presetExamples } from '@/constants/preset-examples';
import { categories } from '@/constants/categories';
import { PreviewDialog } from '@/components/PreviewDialog';
import { copyToClipboard } from '@/utils/copy-to-clipboard';
import { popularFonts } from '@/constants/popular-fonts';
import CreativeText, {
  CreativeTextProps as LibraryCreativeTextProps,
} from '@/components/CreativeText';
import { FieldInput } from '@/components/fields';

export function ExamplesPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);

  const filteredExamples = presetExamples.filter((example) => {
    const matchesCategory =
      selectedCategory === 'All' || example.category === selectedCategory;
    const query = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !query ||
      example.title.toLowerCase().includes(query) ||
      example.description.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  const totalCount = presetExamples.length;
  const visibleCount = filteredExamples.length;
  const previewExample =
    previewIndex !== null ? filteredExamples[previewIndex] : undefined;

  return (
    <div className="container max-w-7xl py-10 sm:py-12">
      <div className="space-y-6 sm:space-y-8">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Text Style Examples
          </h1>
          <p className="mt-3 text-base text-muted-foreground sm:mt-4 sm:text-lg">
            Discover stunning text effects and copy the code to use in your
            projects
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Browsing{' '}
            <span className="font-semibold text-foreground">{visibleCount}</span>{' '}
            out of{' '}
            <span className="font-semibold text-foreground">{totalCount}</span>{' '}
            ready-made styles.
          </p>
        </div>

        <div className="space-y-3 rounded-lg border border-border/80 bg-muted/40 px-3 py-3 sm:px-4 sm:py-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap justify-center gap-2 sm:justify-start">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={
                    selectedCategory === category ? 'primary' : 'outline'
                  }
                  size="sm"
                  rounded
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </Button>
              ))}
            </div>

            <div className="w-full sm:w-64">
              <FieldInput
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name or vibe..."
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
            <span>
              Showing{' '}
              <span className="font-semibold text-foreground">
                {visibleCount}
              </span>{' '}
              {visibleCount === 1 ? 'style' : 'styles'}
              {selectedCategory !== 'All' && (
                <>
                  {' '}
                  in{' '}
                  <span className="font-medium text-foreground">
                    {selectedCategory}
                  </span>{' '}
                  category
                </>
              )}
            </span>
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="underline-offset-2 hover:underline"
              >
                Clear search
              </button>
            )}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleCount === 0 ? (
            <div className="col-span-full flex flex-col items-center justify-center rounded-xl border border-dashed py-12 text-center">
              <Sparkles className="mb-3 h-6 w-6 text-muted-foreground" />
              <p className="text-sm font-medium text-foreground">
                No matching styles found
              </p>
              <p className="mt-1 max-w-sm text-xs text-muted-foreground">
                Try a different search term or remove some filters to see more
                CreativeText presets.
              </p>
              <div className="mt-4 flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('All');
                  }}
                >
                  Clear all filters
                </Button>
              </div>
            </div>
          ) : (
            filteredExamples.map((example, index) => {
              const creativeProps =
                example.props as unknown as LibraryCreativeTextProps;

              return (
                <Card
                  key={`${example.title}-${index}`}
                  className="docs-card group flex h-full min-w-0 flex-col justify-between transition-shadow hover:shadow-sm"
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="space-y-1">
                        <CardTitle className="text-lg">
                          {example.title}
                        </CardTitle>
                        <CardDescription className="text-xs sm:text-sm">
                          {example.description}
                        </CardDescription>
                      </div>
                      <Badge variant="secondary" className="shrink-0 text-xs">
                        {example.category}
                      </Badge>
                    </div>
                  </CardHeader>

                  <CardContent className="flex flex-1 flex-col">
                    <div className="bg-dot-grid relative flex min-h-[120px] items-center justify-center overflow-hidden rounded-md p-3 sm:min-h-[140px] sm:p-4">
                      <CreativeText
                        key={`ct-${example.title}-${index}`}
                        {...creativeProps}
                      >
                        {example.props.text}
                      </CreativeText>
                      <div className="absolute right-2 top-2 flex gap-1.5 opacity-100 sm:opacity-0 sm:transition-opacity sm:duration-200 sm:group-hover:opacity-100">
                        <Button
                          size="xs"
                          variant="secondary"
                          className="h-8 w-8 p-0"
                          title="Preview"
                          onClick={() => setPreviewIndex(index)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button
                          size="xs"
                          variant="secondary"
                          className="h-8 w-8 p-0"
                          title="Copy code"
                          onClick={() => copyToClipboard(example.code)}
                        >
                          <Copy className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })
          )}
        </div>

        <Card className="docs-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5" />
              Popular Google Fonts
            </CardTitle>
            <CardDescription>
              Quick reference for fonts that work great with CreativeText
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {popularFonts.map((font) => (
                <Badge
                  key={font}
                  variant="outline"
                  className="w-full justify-center py-2"
                >
                  {font}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="docs-card overflow-hidden">
          <CardHeader>
            <CardTitle>How to Use</CardTitle>
            <CardDescription>
              Quick guide to implementing these text styles in your project
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <h4 className="text-sm font-semibold">1. Install Package</h4>
                <SyntaxHighlighter
                  language="tsx"
                  code={`npm install react-creative-text`}
                />
              </div>
              <div className="space-y-2">
                <h4 className="text-sm font-semibold">2. Import Component</h4>
                <SyntaxHighlighter
                  language="tsx"
                  code={` import { CreativeText } from 'react-creative-text';`}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {previewExample && (
        <PreviewDialog
          example={previewExample}
          open
          onClose={() => setPreviewIndex(null)}
        />
      )}
    </div>
  );
}
