import React, { useEffect, useMemo, useState } from 'react';
import { Check, ChevronDown, Search, Type } from 'lucide-react';
import {
  Badge,
  Button,
  CloseButton,
  ContentScrollable,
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
  Stack,
  Text,
  ToggleGroup,
  ToggleGroupItem,
} from 'kalki-ui';
import { googleFontFamilies } from '@/components/googleFontFamilies';
import { popularFonts } from '@/constants/popular-fonts';
import { FieldInput } from '@/components/fields';
import { cn } from '@/lib/utils';

const MAX_RESULTS = 48;
const PREVIEW_LINK_ID = 'playground-font-browser-preview';

function loadPreviewFonts(families: string[]) {
  if (typeof document === 'undefined' || families.length === 0) return;
  const unique = Array.from(new Set(families)).slice(0, 32);
  const params = unique
    .map(
      (family) => `family=${encodeURIComponent(family).replace(/%20/g, '+')}`
    )
    .join('&');
  let link = document.getElementById(PREVIEW_LINK_ID) as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.id = PREVIEW_LINK_ID;
    link.rel = 'stylesheet';
    document.head.appendChild(link);
  }
  link.href = `https://fonts.googleapis.com/css2?${params}&display=swap`;
}

interface FontFamilyPickerProps {
  value: string;
  onChange: (font: string) => void;
  id?: string;
}

export const FontFamilyPicker: React.FC<FontFamilyPickerProps> = ({
  value,
  onChange,
  id,
}) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [scope, setScope] = useState<'popular' | 'all'>('popular');
  const popularSet = useMemo(() => new Set(popularFonts), []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return scope === 'popular'
        ? popularFonts
        : googleFontFamilies.slice(0, MAX_RESULTS);
    }
    return googleFontFamilies
      .filter((font) => font.toLowerCase().includes(q))
      .slice(0, MAX_RESULTS);
  }, [query, scope]);

  useEffect(() => {
    if (!open) return;
    loadPreviewFonts([value, ...results.slice(0, 24)]);
  }, [open, results, value]);

  const handleSelect = (font: string) => {
    onChange(font);
    setOpen(false);
    setQuery('');
  };

  return (
    <>
      <Button
        id={id}
        type="button"
        variant="outline"
        size="md"
        block
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={`Select font family (current: ${value})`}
        className="justify-between px-2.5"
      >
        <span
          className="truncate text-[13px] font-medium"
          style={{ fontFamily: `"${value}", sans-serif` }}
        >
          {value}
        </span>
        <span
          className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded bg-primary text-primary-foreground"
          aria-hidden="true"
        >
          <ChevronDown className="h-3 w-3" strokeWidth={2.25} />
        </span>
      </Button>

      <Modal
        open={open}
        onClose={() => {
          setOpen(false);
          setQuery('');
        }}
        size="xl"
      >
        <ModalHeader closeButton>
          <div className="space-y-1">
            <ModalTitle className="flex items-center gap-2">
              <Type className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>Choose Google Font</span>
              <Badge variant="secondary" pill size="sm">
                {googleFontFamilies.length}+
              </Badge>
            </ModalTitle>
            <Text size="xs" variant="secondary" className="text-muted-foreground">
              Preview fonts live and select any Google Font family
            </Text>
          </div>
        </ModalHeader>

        <ModalBody className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative min-w-0 flex-1">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <FieldInput
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search 1,000+ Google Fonts…"
                aria-label="Search fonts"
                className="h-10 pl-9 pr-9"
              />
              {query && (
                <CloseButton
                  size="sm"
                  aria-label="Clear font search"
                  onClick={() => setQuery('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2"
                />
              )}
            </div>

            {!query.trim() && (
              <ToggleGroup
                type="single"
                size="sm"
                value={[scope]}
                aria-label="Font browse scope"
                onValueChange={(next) => {
                  const sel = next[0];
                  if (sel === 'popular' || sel === 'all') setScope(sel);
                }}
              >
                <ToggleGroupItem value="popular" className="text-xs">
                  Popular
                </ToggleGroupItem>
                <ToggleGroupItem value="all" className="text-xs">
                  A–Z Browse
                </ToggleGroupItem>
              </ToggleGroup>
            )}
          </div>

          {results.length === 0 ? (
            <Empty className="py-10">
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <Search />
                </EmptyMedia>
                <EmptyTitle>No matching fonts</EmptyTitle>
                <EmptyDescription>
                  Try searching another family name like
                  &ldquo;Montserrat&rdquo; or &ldquo;Pacifico&rdquo;.
                </EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setQuery('')}
                >
                  Clear search
                </Button>
              </EmptyContent>
            </Empty>
          ) : (
            <ContentScrollable height="50dvh" className="border-none bg-transparent p-0 pr-1 shadow-none">
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {results.map((font) => {
                  const selected = font === value;
                  return (
                    <Button
                      key={font}
                      type="button"
                      variant="outline"
                      size="lg"
                      onClick={() => handleSelect(font)}
                      className={cn(
                        'h-auto flex-col items-start justify-start gap-1.5 rounded-xl p-3 text-left whitespace-normal',
                        selected &&
                          'border-primary bg-primary-soft/50 ring-1 ring-primary/40 hover:bg-primary-soft/65'
                      )}
                    >
                      <Stack
                        direction="row"
                        alignItems="center"
                        justifyContent="between"
                        className="w-full gap-2"
                      >
                        <Text
                          size="xs"
                          variant="secondary"
                          className="truncate font-mono text-[11px] text-muted-foreground"
                        >
                          {font}
                        </Text>
                        <Stack direction="row" alignItems="center" spacing={4} className="shrink-0">
                          {popularSet.has(font) && (
                            <Badge
                              variant="secondary"
                              size="sm"
                              className="px-1.5 py-0.5 text-[9px]"
                            >
                              Popular
                            </Badge>
                          )}
                          {selected && (
                            <Check
                              className="h-3.5 w-3.5 text-primary"
                              aria-hidden="true"
                            />
                          )}
                        </Stack>
                      </Stack>
                      <span
                        className="w-full truncate text-xl font-normal text-foreground"
                        style={{ fontFamily: `"${font}", sans-serif` }}
                      >
                        Creative Text
                      </span>
                    </Button>
                  );
                })}
              </div>
            </ContentScrollable>
          )}
        </ModalBody>

        <ModalFooter>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => {
              setOpen(false);
              setQuery('');
            }}
          >
            Close
          </Button>
        </ModalFooter>
      </Modal>
    </>
  );
};
