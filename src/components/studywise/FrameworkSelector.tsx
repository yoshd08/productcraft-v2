'use client';

import type { FrameworkName } from '@/lib/constants';
import { ALL_FRAMEWORKS, RECOMMENDED_MAX_FRAMEWORKS } from '@/lib/constants';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';

interface FrameworkSelectorProps {
  selectedFrameworks: FrameworkName[];
  onChange: (framework: FrameworkName) => void;
}

export default function FrameworkSelector({ selectedFrameworks, onChange }: FrameworkSelectorProps) {
  const isOverRecommended = selectedFrameworks.length > RECOMMENDED_MAX_FRAMEWORKS;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between flex-wrap gap-2">
          <CardTitle className="text-xl">All Frameworks</CardTitle>
          <div className="flex items-center gap-2">
            <Badge
              variant={isOverRecommended ? 'destructive' : 'secondary'}
              className="text-sm"
            >
              {selectedFrameworks.length} selected
            </Badge>
            {isOverRecommended && (
              <span className="text-xs text-amber-400">
                More than {RECOMMENDED_MAX_FRAMEWORKS} may increase wait time
              </span>
            )}
          </div>
        </div>
        <p className="text-sm text-muted-foreground">
          Select any combination. We recommend up to {RECOMMENDED_MAX_FRAMEWORKS} for the best experience.
        </p>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-72 w-full rounded-md border p-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ALL_FRAMEWORKS.map((framework) => {
              const isChecked = selectedFrameworks.includes(framework);
              return (
                <div key={framework} className="flex items-center space-x-2">
                  <Checkbox
                    id={framework}
                    checked={isChecked}
                    onCheckedChange={() => onChange(framework)}
                    aria-label={`Select framework ${framework}`}
                  />
                  <Label
                    htmlFor={framework}
                    className="text-sm cursor-pointer"
                  >
                    {framework}
                  </Label>
                </div>
              );
            })}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
