import {
  Badge,
  DotSeparator,
  Heading,
  Link,
  Paragraph,
  Stack,
  Text,
  UnOrderedList,
  UnOrderedListItem,
} from 'kalki-ui';
import Logo from '@/components/Logo';
import {
  AUTHOR_URL,
  GITHUB_URL,
  IMAGE_VIEWER_DOCS_URL,
  KALKI_UI_VERSION,
  NPM_URL,
  PACKAGE_VERSION,
  PARENT_SITE_URL,
  TOAST_DOCS_URL,
} from '@/lib/site';

const Footer = () => {
  return (
    <footer className="border-t border-[var(--hairline)] bg-card/55 backdrop-blur-md">
      <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 sm:py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3 sm:col-span-2 lg:col-span-1">
            <Link
              to="/"
              className="inline-flex items-center hover:no-underline"
              aria-label="React Creative Text"
            >
              <Logo size="lg" />
            </Link>
            <Paragraph size="xs" className="max-w-[260px] text-[13px] leading-relaxed text-muted-foreground">
              SVG typography engine for React. Scoped styles, Google Fonts,
              layered shadows, and crisp vector export.
            </Paragraph>
            <Stack direction="row" flexWrap="wrap" alignItems="center" spacing={6}>
              <Badge variant="primary" pill size="sm" className="font-mono text-[10px]">
                v{PACKAGE_VERSION}
              </Badge>
              <Badge variant="secondary" pill size="sm" className="text-[10px]">
                MIT License
              </Badge>
            </Stack>
          </div>

          <div className="space-y-2.5">
            <Heading
              as="h6"
              className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground"
            >
              Documentation
            </Heading>
            <UnOrderedList type="none" className="space-y-1.5 pl-0">
              <UnOrderedListItem>
                <Link to="/examples" variant="subtle" size="sm" className="text-foreground/85 no-underline hover:text-primary hover:underline">
                  Real-World Examples
                </Link>
              </UnOrderedListItem>
              <UnOrderedListItem>
                <Link to="/getting-started" variant="subtle" size="sm" className="text-foreground/85 no-underline hover:text-primary hover:underline">
                  Getting Started
                </Link>
              </UnOrderedListItem>
              <UnOrderedListItem>
                <Link to="/api-reference" variant="subtle" size="sm" className="text-foreground/85 no-underline hover:text-primary hover:underline">
                  API Reference
                </Link>
              </UnOrderedListItem>
            </UnOrderedList>
          </div>

          <div className="space-y-2.5">
            <Heading
              as="h6"
              className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground"
            >
              Kalki UI Ecosystem
            </Heading>
            <UnOrderedList type="none" className="space-y-1.5 pl-0">
              <UnOrderedListItem>
                <Link
                  to={PARENT_SITE_URL}
                  target="_blank"
                  variant="subtle"
                  size="sm"
                  className="text-foreground/85 hover:text-primary"
                >
                  kalki-ui v{KALKI_UI_VERSION}
                </Link>
              </UnOrderedListItem>
              <UnOrderedListItem>
                <Link
                  to={TOAST_DOCS_URL}
                  target="_blank"
                  variant="subtle"
                  size="sm"
                  className="text-foreground/85 hover:text-primary"
                >
                  kalki-ui-toast
                </Link>
              </UnOrderedListItem>
              <UnOrderedListItem>
                <Link
                  to={IMAGE_VIEWER_DOCS_URL}
                  target="_blank"
                  variant="subtle"
                  size="sm"
                  className="text-foreground/85 hover:text-primary"
                >
                  kalki-ui-image-viewer
                </Link>
              </UnOrderedListItem>
            </UnOrderedList>
          </div>

          <div className="space-y-2.5">
            <Heading
              as="h6"
              className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground"
            >
              Package
            </Heading>
            <UnOrderedList type="none" className="space-y-1.5 pl-0">
              <UnOrderedListItem>
                <Link
                  to={NPM_URL}
                  target="_blank"
                  variant="subtle"
                  size="sm"
                  className="text-foreground/85 hover:text-primary"
                >
                  npm Registry
                </Link>
              </UnOrderedListItem>
              <UnOrderedListItem>
                <Link
                  to={GITHUB_URL}
                  target="_blank"
                  variant="subtle"
                  size="sm"
                  className="text-foreground/85 hover:text-primary"
                >
                  GitHub Source
                </Link>
              </UnOrderedListItem>
            </UnOrderedList>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-[var(--hairline)] pb-14 pt-5 sm:flex-row sm:items-center sm:pb-0 sm:pr-14">
          <Stack direction="row" flexWrap="wrap" alignItems="center" spacing={8}>
            <Text variant="secondary" size="xs" className="text-muted-foreground">
              Built exclusively with kalki-ui v{KALKI_UI_VERSION}
            </Text>
            <DotSeparator />
            <Text variant="secondary" size="xs" className="text-muted-foreground">
              Dual ESM / CJS
            </Text>
          </Stack>
          <Text variant="secondary" size="xs" className="text-muted-foreground">
            Crafted by{' '}
            <Link
              to={AUTHOR_URL}
              target="_blank"
              variant="default"
              size="sm"
              className="text-xs font-medium text-foreground hover:text-primary"
            >
              Ravi Teja Ladi
            </Link>
          </Text>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
