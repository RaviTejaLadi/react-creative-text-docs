import React, { useMemo, useState } from 'react';
import { Check, ChevronsUpDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import { Label } from '@/components/ui/label';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { googleFontFamilies } from '@/components/googleFontFamilies';
import { popularFonts } from '@/constants/popular-fonts';
import { cn } from '@/lib/utils';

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
  const popularSet = useMemo(() => new Set(popularFonts), []);

  const otherFonts = useMemo(
    () => googleFontFamilies.filter((f) => !popularSet.has(f)),
    [popularSet]
  );

  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="text-sm font-medium">
        Font family
      </Label>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            id={id}
            variant="outline"
            role="combobox"
            aria-expanded={open}
            className="h-11 w-full justify-between font-normal"
          >
            <span className="truncate">{value}</span>
            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0" align="start">
          <Command>
            <CommandInput placeholder="Search fonts…" className="h-10" />
            <CommandList>
              <CommandEmpty>No font found.</CommandEmpty>
              <CommandGroup heading="Popular">
                {popularFonts.map((font) => (
                  <CommandItem
                    key={font}
                    value={font}
                    onSelect={() => {
                      onChange(font);
                      setOpen(false);
                    }}
                  >
                    <Check
                      className={cn(
                        'mr-2 h-4 w-4',
                        value === font ? 'opacity-100' : 'opacity-0'
                      )}
                    />
                    {font}
                  </CommandItem>
                ))}
              </CommandGroup>
              <CommandGroup heading="All Google Fonts">
                {otherFonts.map((font) => (
                  <CommandItem
                    key={font}
                    value={font}
                    onSelect={() => {
                      onChange(font);
                      setOpen(false);
                    }}
                  >
                    <Check
                      className={cn(
                        'mr-2 h-4 w-4',
                        value === font ? 'opacity-100' : 'opacity-0'
                      )}
                    />
                    {font}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
};
