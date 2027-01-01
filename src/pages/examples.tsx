import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  Check,
  Code2,
  Copy,
  Download,
  ExternalLink,
  Eye,
  FileCode2,
  Plus,
  Search,
  Sparkles,
} from 'lucide-react';
import {
  Badge,
  Box,
  Breadcrumb,
  BreadcrumbItem,
  Button,
  ButtonIcon,
  ButtonText,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  CloseButton,
  Dropdown,
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
  ModalTitle,
  Paragraph,
  SectionHeader,
  SectionHeaderSubTitle,
  SectionHeaderTitle,
  Stack,
  Tab,
  Tabs,
  Tag,
  TagText,
  Text,
  ToggleGroup,
  ToggleGroupItem,
} from 'kalki-ui';
import { toast } from 'kalki-ui-toast';
import {
  CreativeText,
  copyCreativeTextSvg,
  downloadCreativeTextPng,
  downloadCreativeTextSvg,
  type CreativeTextProps as LibraryCreativeTextProps,
} from 'react-creative-text';
import {
  REAL_WORLD_CATEGORIES,
  REAL_WORLD_EXAMPLES,
  type RealWorldCategory,
  type RealWorldExample,
} from '@/constants/real-world-examples';
import { RealWorldMockup } from '@/components/RealWorldMockups';
import { SyntaxHighlighter } from '@/components/SyntaxHighLighter/SyntaxHighLighter';
import { presetExamples } from '@/constants/preset-examples';
import {
  CATEGORY_COUNTS,
  allCategories,
  categories,
} from '@/constants/categories';
import { PreviewDialog } from '@/components/PreviewDialog';
import { popularFonts } from '@/constants/popular-fonts';
import { FieldInput } from '@/components/fields';
import { cn } from '@/lib/utils';

type PresetItem = (typeof presetExamples)[number];
type CardBg = 'dark' | 'light' | 'aurora';

const CARD_BG_CLASSES: Record<CardBg, string> = {
  dark: 'stage-bg-dark',
  light: 'stage-bg-light',
  aurora: 'stage-bg-aurora',
};

const PAGE_SIZE = 18;

function RealWorldCard({
  example,
  onInspect,
  onOpenStudio,
}: {
  example: RealWorldExample;
  onInspect: () => void;
  onOpenStudio: () => void;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(example.code);
      setCopied(true);
      toast.success('Snippet copied');
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      toast.error('Clipboard unavailable');
    }
  };

  return (
    <Card className="mac-window group flex h-full min-w-0 flex-col overflow-hidden transition-shadow hover:shadow-[var(--mac-shadow-lg)]">
      <div className="mac-window-bar">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="mac-traffic-dot mac-traffic-inactive mac-traffic-red h-2.5 w-2.5" />
          <span className="mac-traffic-dot mac-traffic-inactive mac-traffic-yellow h-2.5 w-2.5" />
          <span className="mac-traffic-dot mac-traffic-inactive mac-traffic-green h-2.5 w-2.5" />
        </div>
        <Text
          size="xs"
          variant="secondary"
          className="truncate font-mono text-[11px] text-muted-foreground"
        >
          {example.filename}
        </Text>
        <Badge variant="secondary" size="sm" className="shrink-0 text-[10px]">
          {example.category}
        </Badge>
      </div>

      <button
        type="button"
        onClick={onInspect}
        className="relative aspect-[16/10] w-full shrink-0 cursor-zoom-in overflow-hidden border-b border-[var(--hairline)] text-left focus-visible:outline-none"
        aria-label={`Inspect ${example.title}`}
      >
        <RealWorldMockup example={example} />
      </button>

      <CardHeader className="pb-2">
        <CardTitle className="text-[15.5px]">{example.title}</CardTitle>
        <CardDescription className="text-[13px] leading-relaxed">
          {example.subtitle}
        </CardDescription>
      </CardHeader>

      <CardFooter className="mt-auto flex-wrap items-center gap-2 pt-1">
        <Button
          type="button"
          variant="primary"
          size="sm"
          onClick={onInspect}
          className="gap-1.5"
        >
          <ButtonIcon>
            <Code2 aria-hidden="true" />
          </ButtonIcon>
          <ButtonText>View Code</ButtonText>
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onOpenStudio}
          className="gap-1.5"
        >
          <ButtonIcon>
            <ExternalLink aria-hidden="true" />
          </ButtonIcon>
          <ButtonText>Open in Studio</ButtonText>
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={handleCopy}
          className="ml-auto gap-1"
          aria-label={`Copy ${example.title} code`}
        >
          <ButtonIcon>
            {copied ? (
              <Check className="text-success" aria-hidden="true" />
            ) : (
              <Copy aria-hidden="true" />
            )}
          </ButtonIcon>
          <ButtonText>{copied ? 'Copied' : 'Copy'}</ButtonText>
        </Button>
      </CardFooter>
    </Card>
  );
}

function RealWorldInspectModal({
  example,
  onClose,
  onOpenStudio,
}: {
  example: RealWorldExample;
  onClose: () => void;
  onOpenStudio: () => void;
}) {
  const creativeRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);
  const [svgCopied, setSvgCopied] = useState(false);
  const [exportingPng, setExportingPng] = useState(false);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(example.code);
      setCopied(true);
      toast.success('React snippet copied');
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      toast.error('Clipboard unavailable');
    }
  };

  const handleCopySvg = async () => {
    const ok = await copyCreativeTextSvg(creativeRef.current);
    if (ok) {
      setSvgCopied(true);
      toast.success('SVG markup copied');
      window.setTimeout(() => setSvgCopied(false), 1600);
    } else {
      toast.error('Unable to copy SVG');
    }
  };

  const handleDownloadSvg = async () => {
    const ok = await downloadCreativeTextSvg(
      creativeRef.current,
      `${example.id}.svg`
    );
    if (ok) toast.success('SVG downloaded (font embedded)');
    else toast.error('Unable to download SVG');
  };

  const handleDownloadPng = async () => {
    setExportingPng(true);
    try {
      const ok = await downloadCreativeTextPng(creativeRef.current, {
        filename: `${example.id}.png`,
        scale: 2,
      });
      if (ok) toast.success('PNG downloaded (2×)');
      else toast.error('PNG export failed');
    } finally {
      setExportingPng(false);
    }
  };

  return (
    <Modal open onClose={onClose} size="2xl">
      <ModalHeader closeButton>
        <div className="space-y-1 pr-2">
          <ModalTitle className="flex flex-wrap items-center gap-2">
            <span>{example.title}</span>
            <Badge variant="primary" pill size="sm">
              {example.category}
            </Badge>
          </ModalTitle>
          <Text size="xs" variant="secondary" className="text-muted-foreground">
            {example.subtitle}
          </Text>
        </div>
      </ModalHeader>

      <ModalBody className="space-y-4">
        <Box
          outlined
          rounded
          className="aspect-[16/10] w-full max-h-[340px] overflow-hidden"
        >
          <RealWorldMockup example={example} creativeRef={creativeRef} />
        </Box>

        <Paragraph size="xs" className="text-[13px] leading-relaxed text-muted-foreground">
          <strong className="text-foreground">Why SVG: </strong>
          {example.whySvg}
        </Paragraph>

        <SyntaxHighlighter
          language="tsx"
          title={example.filename}
          code={example.code}
        />
      </ModalBody>

      <ModalFooter className="flex flex-wrap items-center justify-between gap-2">
        <Stack direction="row" flexWrap="wrap" alignItems="center" spacing={6}>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleCopySvg}
            className="gap-1.5"
          >
            <ButtonIcon>
              {svgCopied ? (
                <Check aria-hidden="true" />
              ) : (
                <FileCode2 aria-hidden="true" />
              )}
            </ButtonIcon>
            <ButtonText>{svgCopied ? 'SVG Copied' : 'Copy SVG'}</ButtonText>
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleDownloadSvg}
            className="gap-1.5"
          >
            <ButtonIcon>
              <Download aria-hidden="true" />
            </ButtonIcon>
            <ButtonText>SVG</ButtonText>
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleDownloadPng}
            isPending={exportingPng}
            isPendingText="Exporting…"
          >
            PNG 2×
          </Button>
        </Stack>

        <Stack direction="row" flexWrap="wrap" alignItems="center" spacing={8}>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onOpenStudio}
            className="gap-1.5"
          >
            <ButtonIcon>
              <ExternalLink aria-hidden="true" />
            </ButtonIcon>
            <ButtonText>Open in Studio</ButtonText>
          </Button>
          <Button
            type="button"
            variant="primary"
            size="sm"
            onClick={handleCopyCode}
            className="gap-1.5"
          >
            <ButtonIcon>
              {copied ? (
                <Check aria-hidden="true" />
              ) : (
                <Copy aria-hidden="true" />
              )}
            </ButtonIcon>
            <ButtonText>{copied ? 'Copied' : 'Copy Code'}</ButtonText>
          </Button>
        </Stack>
      </ModalFooter>
    </Modal>
  );
}

function PresetSwatchCard({
  example,
  backdrop,
  onPreview,
}: {
  example: PresetItem;
  backdrop: CardBg;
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
      toast.success('React snippet copied');
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      toast.error('Clipboard unavailable');
    }
  };

  return (
    <Card className="cv-auto docs-card group flex h-full min-w-0 flex-col overflow-hidden transition-shadow hover:shadow-[var(--mac-shadow-md)]">
      <button
        type="button"
        onClick={onPreview}
        className={cn(
          'relative flex h-[180px] w-full shrink-0 cursor-zoom-in items-center justify-center overflow-hidden border-b border-[var(--hairline)] px-4 py-4',
          CARD_BG_CLASSES[backdrop]
        )}
        aria-label={`Preview ${example.title}`}
      >
        <div className="example-preview-fit flex h-full w-full items-center justify-center">
          <CreativeText
            {...creativeProps}
            responsive
            maxWidth="100%"
            className="pointer-events-none"
          >
            {example.props.text}
          </CreativeText>
        </div>
      </button>

      <CardContent className="flex flex-1 flex-col gap-2.5 p-3.5 sm:p-3.5">
        <Stack direction="row" alignItems="start" justifyContent="between" spacing={8}>
          <Text strong size="sm" className="truncate font-semibold text-foreground">
            {example.title}
          </Text>
          <Badge variant="secondary" size="sm" className="shrink-0 text-[10px]">
            {example.category}
          </Badge>
        </Stack>
        {fontLabel && (
          <Text
            size="xs"
            variant="secondary"
            className="truncate font-mono text-[11px] text-muted-foreground"
          >
            {fontLabel}
          </Text>
        )}
        <div className="mt-auto grid grid-cols-2 gap-1.5 pt-1">
          <Button
            type="button"
            size="xs"
            variant="outline"
            onClick={onPreview}
            className="gap-1"
          >
            <ButtonIcon>
              <Eye aria-hidden="true" />
            </ButtonIcon>
            <ButtonText>Preview</ButtonText>
          </Button>
          <Button
            type="button"
            size="xs"
            variant="primary"
            onClick={handleCopy}
            className="gap-1"
          >
            <ButtonIcon>
              {copied ? (
                <Check aria-hidden="true" />
              ) : (
                <Copy aria-hidden="true" />
              )}
            </ButtonIcon>
            <ButtonText>{copied ? 'Copied' : 'Copy'}</ButtonText>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export function ExamplesPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [rwCategory, setRwCategory] = useState<RealWorldCategory>('All');
  const [inspectingExample, setInspectingExample] =
    useState<RealWorldExample | null>(null);

  const [presetCategory, setPresetCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [backdrop, setBackdrop] = useState<CardBg>('dark');
  const [visibleLimit, setVisibleLimit] = useState(PAGE_SIZE);
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (
      paramCat &&
      REAL_WORLD_CATEGORIES.includes(paramCat as RealWorldCategory)
    ) {
      setRwCategory(paramCat as RealWorldCategory);
    }
  }, [searchParams]);

  const filteredRealWorld = useMemo(
    () =>
      rwCategory === 'All'
        ? REAL_WORLD_EXAMPLES
        : REAL_WORLD_EXAMPLES.filter((item) => item.category === rwCategory),
    [rwCategory]
  );

  const filteredPresets = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return presetExamples.filter((example) => {
      const matchesCategory =
        presetCategory === 'All' || example.category === presetCategory;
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
        font.toLowerCase().includes(query)
      );
    });
  }, [searchQuery, presetCategory]);

  const displayedPresets = filteredPresets.slice(0, visibleLimit);
  const hasMorePresets = visibleLimit < filteredPresets.length;
  const previewPreset =
    previewIndex !== null ? filteredPresets[previewIndex] : undefined;

  const openInStudio = (id: string) => {
    navigate(`/?example=${encodeURIComponent(id)}#playground`);
  };

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 sm:py-12">
      <div className="space-y-8">
        <Breadcrumb separator="chevron" size="sm">
          <BreadcrumbItem to="/">Home</BreadcrumbItem>
          <BreadcrumbItem active>Examples</BreadcrumbItem>
        </Breadcrumb>

        <SectionHeader variant="transparent" size="lg" className="max-w-2xl p-0">
          <SectionHeaderTitle className="text-3xl sm:text-4xl">
            Real-World Examples
          </SectionHeaderTitle>
          <SectionHeaderSubTitle className="text-[15px] leading-relaxed">
            Practical production UI patterns built with{' '}
            <strong className="font-semibold text-foreground">
              react-creative-text
            </strong>
            . Inspect the source, export crisp SVGs/PNGs, or load any example
            straight into the Studio Playground.
          </SectionHeaderSubTitle>
        </SectionHeader>

        <Tabs
          size="sm"
          aria-label="Examples sections"
          bodyStyles={{
            border: 'none',
            background: 'transparent',
            boxShadow: 'none',
            borderRadius: 0,
            overflow: 'visible',
          }}
        >
          <Tab
            label={`Real-World UI (${REAL_WORLD_EXAMPLES.length})`}
            value="real-world"
            className="space-y-5 p-0 pt-2.5"
          >
            <div>
              <ToggleGroup
                type="single"
                size="sm"
                value={[rwCategory]}
                aria-label="Filter real-world examples"
                onValueChange={(next) => {
                  const sel = next[0];
                  if (sel) setRwCategory(sel as RealWorldCategory);
                }}
                className="flex-wrap justify-start"
              >
                {REAL_WORLD_CATEGORIES.map((cat) => (
                  <ToggleGroupItem
                    key={cat}
                    value={cat}
                    className="whitespace-nowrap text-xs"
                  >
                    {cat}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              {filteredRealWorld.map((example) => (
                <RealWorldCard
                  key={example.id}
                  example={example}
                  onInspect={() => setInspectingExample(example)}
                  onOpenStudio={() => openInStudio(example.id)}
                />
              ))}
            </div>
          </Tab>

          <Tab
            label={`Style Presets (${presetExamples.length})`}
            value="presets"
            className="space-y-5 p-0 pt-2.5"
          >
            <Card className="docs-card">
              <CardContent className="space-y-3 p-3.5 sm:p-4">
                <div className="flex flex-col gap-2.5 md:flex-row md:flex-nowrap md:items-center">
                  <div className="relative min-w-0 flex-1">
                    <Search
                      className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <FieldInput
                      type="search"
                      value={searchQuery}
                      onChange={(e) => {
                        setSearchQuery(e.target.value);
                        setVisibleLimit(PAGE_SIZE);
                      }}
                      placeholder="Search preset name or font family…"
                      className="pl-9 pr-9"
                      aria-label="Search presets"
                    />
                    {searchQuery && (
                      <CloseButton
                        size="sm"
                        aria-label="Clear search"
                        onClick={() => setSearchQuery('')}
                        className="absolute right-1.5 top-1/2 -translate-y-1/2"
                      />
                    )}
                  </div>

                  <Stack direction="row" alignItems="center" spacing={8} className="shrink-0">
                    <Dropdown
                      value={presetCategory}
                      onValueChange={(next) => {
                        setPresetCategory(next);
                        setVisibleLimit(PAGE_SIZE);
                      }}
                      placeholder="All categories"
                      className="w-auto shrink-0"
                    >
                      <Dropdown.Trigger className="min-w-[175px]">
                        <Dropdown.Value />
                      </Dropdown.Trigger>
                      <Dropdown.Content className="max-h-72 overflow-y-auto">
                        <Dropdown.Label>Categories</Dropdown.Label>
                        {allCategories
                          .filter((c) => c !== 'Featured')
                          .map((cat) => (
                            <Dropdown.Item key={cat} value={cat}>
                              {cat} (
                              {cat === 'All'
                                ? presetExamples.length
                                : (CATEGORY_COUNTS[cat] ?? 0)}
                              )
                            </Dropdown.Item>
                          ))}
                      </Dropdown.Content>
                    </Dropdown>

                    <ToggleGroup
                      type="single"
                      size="sm"
                      value={[backdrop]}
                      aria-label="Card backdrop"
                      onValueChange={(next) => {
                        const sel = next[0];
                        if (sel) setBackdrop(sel as CardBg);
                      }}
                    >
                      {(['dark', 'light', 'aurora'] as CardBg[]).map((bg) => (
                        <ToggleGroupItem
                          key={bg}
                          value={bg}
                          aria-label={`${bg} backdrop`}
                          className="h-6 px-1.5"
                        >
                          <span
                            className={cn(
                              'block h-3.5 w-3.5 rounded-[4px] border border-black/20 dark:border-white/25',
                              CARD_BG_CLASSES[bg]
                            )}
                            aria-hidden="true"
                          />
                        </ToggleGroupItem>
                      ))}
                    </ToggleGroup>
                  </Stack>
                </div>

                <div className="no-scrollbar overflow-x-auto pb-0.5">
                  <ToggleGroup
                    type="single"
                    size="sm"
                    value={[presetCategory]}
                    aria-label="Quick category filter"
                    onValueChange={(next) => {
                      const sel = next[0];
                      if (sel) {
                        setPresetCategory(sel);
                        setVisibleLimit(PAGE_SIZE);
                      }
                    }}
                    className="flex-nowrap justify-start"
                  >
                    {categories
                      .filter((c) => c !== 'Featured')
                      .map((category) => (
                        <ToggleGroupItem
                          key={category}
                          value={category}
                          className="whitespace-nowrap text-xs"
                        >
                          {category}
                        </ToggleGroupItem>
                      ))}
                  </ToggleGroup>
                </div>
              </CardContent>
            </Card>

            {filteredPresets.length === 0 ? (
              <Empty className="py-12">
                <EmptyHeader>
                  <EmptyMedia variant="icon">
                    <Sparkles />
                  </EmptyMedia>
                  <EmptyTitle>No matching presets</EmptyTitle>
                  <EmptyDescription>
                    Try another keyword or clear your filters.
                  </EmptyDescription>
                </EmptyHeader>
                <EmptyContent>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setSearchQuery('');
                      setPresetCategory('All');
                    }}
                  >
                    Clear filters
                  </Button>
                </EmptyContent>
              </Empty>
            ) : (
              <>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {displayedPresets.map((example, index) => (
                    <PresetSwatchCard
                      key={`${example.category}-${example.title}-${index}`}
                      example={example}
                      backdrop={backdrop}
                      onPreview={() => setPreviewIndex(index)}
                    />
                  ))}
                </div>

                {hasMorePresets && (
                  <div className="flex justify-center pt-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="md"
                      rounded
                      onClick={() =>
                        setVisibleLimit((prev) => prev + PAGE_SIZE)
                      }
                      className="gap-1.5"
                    >
                      <ButtonIcon>
                        <Plus aria-hidden="true" />
                      </ButtonIcon>
                      <ButtonText>
                        Load{' '}
                        {Math.min(
                          PAGE_SIZE,
                          filteredPresets.length - displayedPresets.length
                        )}{' '}
                        more ({filteredPresets.length - displayedPresets.length}{' '}
                        left)
                      </ButtonText>
                    </Button>
                  </div>
                )}
              </>
            )}

            <Card className="docs-card">
              <CardContent className="flex flex-wrap items-center gap-2 p-4 sm:p-4">
                <Text
                  size="xs"
                  variant="secondary"
                  className="mr-1 font-medium text-muted-foreground"
                >
                  Popular fonts:
                </Text>
                {popularFonts.map((font) => (
                  <Button
                    key={font}
                    type="button"
                    variant="ghost"
                    size="xs"
                    className="h-auto p-0 hover:bg-transparent"
                    onClick={() => {
                      setSearchQuery(font);
                      setPresetCategory('All');
                      setVisibleLimit(PAGE_SIZE);
                    }}
                  >
                    <Tag variant="secondary" size="sm" className="cursor-pointer">
                      <TagText>{font}</TagText>
                    </Tag>
                  </Button>
                ))}
              </CardContent>
            </Card>
          </Tab>
        </Tabs>
      </div>

      {inspectingExample && (
        <RealWorldInspectModal
          example={inspectingExample}
          onClose={() => setInspectingExample(null)}
          onOpenStudio={() => {
            setInspectingExample(null);
            openInStudio(inspectingExample.id);
          }}
        />
      )}

      {previewPreset && (
        <PreviewDialog
          example={previewPreset}
          open
          onClose={() => setPreviewIndex(null)}
        />
      )}
    </div>
  );
}
