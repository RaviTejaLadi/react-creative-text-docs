import { useState } from 'react';
import { Copy, Sparkles, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Dialog, DialogTrigger } from '@/components/ui/dialog';
import { SyntaxHighlighter } from '@/components/SyntaxHighLighter/SyntaxHighLighter';
import { presetExamples } from '@/constants/preset-examples';
import { categories } from '@/constants/categories';
import { PreviewDialog } from '@/components/PreviewDialog';
import { copyToClipboard } from '@/utils/copy-to-clipboard';
import { popularFonts } from '@/constants/popular-fonts';
import CreativeText, {
  CreativeTextProps as LibraryCreativeTextProps,
} from '@/components/CreativeText';
// import { CreativeText } from 'react-creative-text';

export function ExamplesPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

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

  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8 max-w-7xl">
      <div className="space-y-8">
        {/* Hero Section */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Text Style Examples
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Discover stunning text effects and copy the code to use in your
            projects
          </p>
          <p className="text-sm text-muted-foreground">
            Browsing <span className="font-semibold">{visibleCount}</span> out
            of <span className="font-semibold">{totalCount}</span> ready-made
            styles.
          </p>
        </div>

        {/* Category Filter */}
        <div className="space-y-3 rounded-xl border bg-muted/40 px-4 py-3 sm:px-6 sm:py-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap justify-center gap-2 sm:justify-start">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={
                    selectedCategory === category ? 'default' : 'outline'
                  }
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className="rounded-full px-4"
                >
                  {category}
                </Button>
              ))}
            </div>

            <div className="w-full sm:w-64">
              <Input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name or vibe..."
                className="h-9"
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

        {/* Examples Grid */}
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
                  className="group flex h-full flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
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
                    <div className="bg-dot-grid relative flex min-h-[140px] items-center justify-center overflow-hidden rounded-lg p-4">
                      <CreativeText
                        key={`ct-${example.title}-${index}`}
                        {...creativeProps}
                      >
                        {example.props.text}
                      </CreativeText>
                      <div className="absolute right-2 top-2 flex gap-1.5 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button
                              size="icon"
                              variant="secondary"
                              className="h-8 w-8 shadow-sm"
                              title="Preview"
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                          </DialogTrigger>
                          <PreviewDialog example={example} />
                        </Dialog>
                        <Button
                          size="icon"
                          variant="secondary"
                          className="h-8 w-8 shadow-sm"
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

        {/* Popular Fonts Reference */}
        <Card>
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
                <div key={font} className="group">
                  <Badge
                    variant="outline"
                    className="w-full justify-center py-2 cursor-pointer hover:bg-muted transition-colors"
                  >
                    {font}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Usage Instructions */}
        <Card>
          <CardHeader>
            <CardTitle>How to Use</CardTitle>
            <CardDescription>
              Quick guide to implementing these text styles in your project
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <h4 className="font-semibold text-sm">1. Install Package</h4>
                <SyntaxHighlighter
                  language="tsx"
                  code={`npm install react-creative-text`}
                />
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-sm">2. Import Component</h4>
                <SyntaxHighlighter
                  language="tsx"
                  code={` import { CreativeText } from 'react-creative-text';`}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
