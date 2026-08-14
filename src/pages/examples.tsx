import { useMemo, useState } from 'react';
import { Check, Copy, Eye, Search, Sparkles, X } from 'lucide-react';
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
import { popularFonts } from '@/constants/popular-fonts';
import {
  CreativeText,
  type CreativeTextProps as LibraryCreativeTextProps,
} from 'react-creative-text';
import { FieldInput } from '@/components/fields';
import { cn } from '@/lib/utils';

type ExampleItem = (typeof presetExamples)[number];

function ExampleCard({
  example,
  onPreview,
}: {
  example: ExampleItem;
  onPreview: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const creativeProps = example.props as unknown as LibraryCreativeTextProps;
  const fontLabel =
    typeof example.props.fontFamily === 'string'
      ? example.props.fontFamily
      : undefined;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(example.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // ignore clipboard failures
    }
  };

  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-border/60 bg-card shadow-none transition-[border-color,box-shadow] hover:border-border hover:shadow-sm dark:border-white/10 dark:hover:border-white/20">
      <button
        type="button"
        onClick={onPreview}
        className="relative flex min-h-[168px] w-full cursor-zoom-in items-center justify-center overflow-hidden border-b border-border/50 bg-[radial-gradient(circle_at_top,_#1e293b_0%,_#020617_70%)] px-4 py-6 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background dark:border-white/10 sm:min-h-[188px]"
        aria-label={`Preview ${example.title}`}
      >
        <div className="pointer-events-none absolute inset-0 opacity-40 [background-image:radial-gradient(rgba(148,163,184,0.22)_1px,transparent_1px)] [background-size:14px_14px]" />
        <div className="relative z-[1] flex w-full max-w-full items-center justify-center scale-[0.58] sm:scale-[0.68]">
          <CreativeText
            {...creativeProps}
            responsive
            maxWidth="100%"
            className="pointer-events-none"
          >
            {example.props.text}
          </CreativeText>
        </div>
        <span className="absolute bottom-2 right-2 rounded-md bg-black/50 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-slate-200 opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
          Click to enlarge
        </span>
      </button>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 space-y-1">
            <h3 className="truncate text-base font-semibold tracking-tight text-foreground">
              {example.title}
            </h3>
            <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
              {example.description}
            </p>
          </div>
          <Badge variant="secondary" className="shrink-0 text-[11px]">
            {example.category}
          </Badge>
        </div>

        {fontLabel && (
          <p className="truncate font-mono text-[11px] text-muted-foreground">
            {fontLabel}
          </p>
        )}

        <div className="mt-auto grid grid-cols-2 gap-2 pt-1">
          <Button
            type="button"
            size="sm"
            variant="outline"
            className="w-full gap-1.5"
            onClick={onPreview}
          >
            <Eye className="h-3.5 w-3.5 shrink-0" />
            Preview
          </Button>
          <Button
            type="button"
            size="sm"
            variant="primary"
            className="w-full gap-1.5"
            onClick={handleCopy}
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 shrink-0" />
            ) : (
              <Copy className="h-3.5 w-3.5 shrink-0" />
            )}
            {copied ? 'Copied' : 'Copy code'}
          </Button>
        </div>
      </div>
    </article>
  );
}

export function ExamplesPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);

  const filteredExamples = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return presetExamples.filter((example) => {
      const matchesCategory =
        selectedCategory === 'All' || example.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      const font =
        typeof example.props.fontFamily === 'string'
          ? example.props.fontFamily
          : '';
      return (
        example.title.toLowerCase().includes(query) ||
        example.description.toLowerCase().includes(query) ||
        example.category.toLowerCase().includes(query) ||
        font.toLowerCase().includes(query) ||
        example.props.text.toLowerCase().includes(query)
      );
    });
  }, [searchQuery, selectedCategory]);

  const totalCount = presetExamples.length;
  const visibleCount = filteredExamples.length;
  const previewExample =
    previewIndex !== null ? filteredExamples[previewIndex] : undefined;
  const hasFilters = selectedCategory !== 'All' || Boolean(searchQuery.trim());

  return (
    <div className="container max-w-7xl py-10 sm:py-12">
      <div className="space-y-6 sm:space-y-8">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Text Style Examples
          </h1>
          <p className="mt-3 text-base text-muted-foreground sm:mt-4 sm:text-lg">
            Browse ready-made effects, preview them full-size, and copy the
            code into your project.
          </p>
        </div>

        <div className="sticky top-14 z-20 -mx-4 space-y-3 border-y border-border/50 bg-background/95 px-4 py-3 backdrop-blur supports-[backdrop-filter]:bg-background/80 dark:border-white/10 sm:mx-0 sm:rounded-xl sm:border sm:px-4 sm:py-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <FieldInput
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search styles, fonts, or keywords…"
              className="h-10 pl-9 pr-9"
              aria-label="Search examples"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex gap-2 overflow-x-auto pb-0.5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    'shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors',
                    active
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border/60 bg-card text-muted-foreground hover:border-border hover:bg-muted hover:text-foreground dark:border-white/10 dark:hover:border-white/20'
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
            <span>
              Showing{' '}
              <span className="font-semibold text-foreground">
                {visibleCount}
              </span>{' '}
              of{' '}
              <span className="font-semibold text-foreground">{totalCount}</span>{' '}
              styles
              {selectedCategory !== 'All' && (
                <>
                  {' '}
                  in{' '}
                  <span className="font-medium text-foreground">
                    {selectedCategory}
                  </span>
                </>
              )}
            </span>
            {hasFilters && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="font-medium text-foreground underline-offset-2 hover:underline"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
          {visibleCount === 0 ? (
            <div className="col-span-full flex flex-col items-center justify-center rounded-xl border border-dashed border-border/80 bg-muted/20 py-16 text-center">
              <Sparkles className="mb-3 h-6 w-6 text-muted-foreground" />
              <p className="text-sm font-medium text-foreground">
                No matching styles
              </p>
              <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                Try another keyword or clear the category filter.
              </p>
              <Button
                size="sm"
                variant="outline"
                className="mt-4"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
              >
                Clear filters
              </Button>
            </div>
          ) : (
            filteredExamples.map((example, index) => (
              <ExampleCard
                key={`${example.category}-${example.title}-${index}`}
                example={example}
                onPreview={() => setPreviewIndex(index)}
              />
            ))
          )}
        </div>

        <Card className="docs-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Sparkles className="h-5 w-5" />
              Popular Google Fonts
            </CardTitle>
            <CardDescription>
              Fonts that pair well with CreativeText effects
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {popularFonts.map((font) => (
                <Badge
                  key={font}
                  variant="outline"
                  className="cursor-pointer px-2.5 py-1 text-xs font-normal"
                  onClick={() => setSearchQuery(font)}
                >
                  {font}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="docs-card overflow-hidden">
          <CardHeader>
            <CardTitle className="text-lg">How to use</CardTitle>
            <CardDescription>
              Import from the package — styles load automatically (v1.3+)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <h4 className="text-sm font-semibold">1. Install</h4>
                <SyntaxHighlighter
                  language="bash"
                  code={`npm install react-creative-text`}
                />
              </div>
              <div className="space-y-2">
                <h4 className="text-sm font-semibold">2. Import</h4>
                <SyntaxHighlighter
                  language="tsx"
                  code={`import { CreativeText } from 'react-creative-text';`}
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
