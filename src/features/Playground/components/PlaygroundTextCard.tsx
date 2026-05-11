import React from 'react';
import { Type } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface PlaygroundTextCardProps {
  value: string;
  onChange: (value: string) => void;
}

export const PlaygroundTextCard: React.FC<PlaygroundTextCardProps> = ({
  value,
  onChange,
}) => (
  <Card className="border-border/60 bg-card/90 shadow-md backdrop-blur-sm">
    <CardHeader className="border-b border-border/40 pb-3">
      <CardTitle className="flex items-center gap-2 text-lg font-semibold">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted text-foreground">
          <Type className="h-5 w-5" aria-hidden />
        </span>
        Your text
      </CardTitle>
    </CardHeader>
    <CardContent className="pt-4">
      <Textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Type a headline, slogan, or logo text…"
        className="min-h-[100px] resize-y text-base leading-relaxed"
        spellCheck
      />
    </CardContent>
  </Card>
);
