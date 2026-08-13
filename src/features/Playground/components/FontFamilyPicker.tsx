import React, { useEffect, useMemo, useState } from 'react';
import { Check, ChevronsUpDown } from 'lucide-react';
import { Label } from '@/components/ui/label';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import { googleFontFamilies } from '@/components/googleFontFamilies';
import { popularFonts } from '@/constants/popular-fonts';
import { cn } from '@/lib/utils';

const MAX_SEARCH_RESULTS = 60;
const PREVIEW_LINK_ID = 'playground-font-preview';

function loadPreviewFonts(families: string[]) {
  if (typeof document === 'undefined' || families.length === 0) return;
  const unique = [...new Set(families)].slice(0, 24);
  const params = unique
    .map((family) => `family=${encodeURIComponent(family).replace(/%20/g, '+')}`)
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
  const popularSet = useMemo(() => new Set(popularFonts), []);

  const { popular, rest } = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return { popular: popularFonts, rest: [] as string[] };
    }
    const matches = googleFontFamilies
      .filter((font) => font.toLowerCase().includes(q))
      .slice(0, MAX_SEARCH_RESULTS);
    return {
      popular: matches.filter((font) => popularSet.has(font)),
      rest: matches.filter((font) => !popularSet.has(font)),
    };
  }, [popularSet, query]);

  useEffect(() => {
    if (!open) return;
    loadPreviewFonts([value, ...popular, ...rest.slice(0, 16)]);
  }, [open, popular, rest, value]);

  const selectFont = (font: string) => {
    onChange(font);
    setOpen(false);
    setQuery('');
  };

  const renderFontOption = (font: string) => {
    const selected = font === value;
    return (
      <CommandItem
        key={font}
        value={font}
        onSelect={() => selectFont(font)}
        className={cn(
          'gap-2 py-2 text-sm',
          selected && 'bg-accent text-accent-foreground'
        )}
      >
        <span className="truncate" style={{ fontFamily: `"${font}", sans-serif` }}>
          {font}
        </span>
        <Check
          className={cn(
            'ml-auto h-4 w-4 shrink-0',
            selected ? 'opacity-100' : 'opacity-0'
          )}
        />
      </CommandItem>
    );
  };

  return (
    <div className="space-y-2">
      <Label htmlFor={id}>Font family</Label>
      <Popover
        modal={false}
        open={open}
        onOpenChange={(next) => {
          setOpen(next);
          if (!next) setQuery('');
        }}
      >
        <PopoverTrigger asChild>
          <button
            id={id}
            type="button"
            role="combobox"
            aria-expanded={open}
            className="flex h-11 w-full items-center justify-between rounded-md border border-border/45 bg-background/85 px-3 text-sm shadow-sm outline-none transition-colors hover:bg-accent/40 focus-visible:ring-1 focus-visible:ring-ring"
          >
            <span
              className="truncate"
              style={{ fontFamily: `"${value}", sans-serif` }}
            >
              {value}
            </span>
            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </button>
        </PopoverTrigger>
        <PopoverContent
          align="start"
          side="bottom"
          className="w-[var(--radix-popover-trigger-width)] min-w-[16rem] max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border-border/45 bg-popover/95 p-0 shadow-xl backdrop-blur-sm supports-[backdrop-filter]:bg-popover/90"
        >
          <Command shouldFilter={false} className="bg-transparent">
            <CommandInput
              value={query}
              onValueChange={setQuery}
              placeholder="Search 1000+ Google Fonts"
              autoFocus
              className="h-11"
            />
            <CommandList className="max-h-72 p-1">
              {popular.length === 0 && rest.length === 0 ? (
                <CommandEmpty>No font found.</CommandEmpty>
              ) : (
                <>
                  {popular.length > 0 && (
                    <CommandGroup heading={query.trim() ? 'Popular matches' : 'Popular'}>
                      {popular.map(renderFontOption)}
                    </CommandGroup>
                  )}
                  {rest.length > 0 && (
                    <CommandGroup heading="Google Fonts">
                      {rest.map(renderFontOption)}
                    </CommandGroup>
                  )}
                </>
              )}
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
};
