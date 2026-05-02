'use client';

import type { AnalyzeCaseStudyOutput } from '@/ai/flows/analyze-case-study';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { LayoutList } from 'lucide-react';

interface AnalysisSummaryTableProps {
  analysisResults: AnalyzeCaseStudyOutput;
}

export default function AnalysisSummaryTable({ analysisResults }: AnalysisSummaryTableProps) {
  if (!analysisResults || analysisResults.length === 0) return null;

  return (
    <Card className="mb-8 border-border/50">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center gap-2">
          <LayoutList className="h-5 w-5 text-primary" />
          Cross-Framework Summary
        </CardTitle>
        <p className="text-sm text-muted-foreground">Key insights and strategies from all selected frameworks at a glance.</p>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/50">
                <th className="text-left py-2 pr-4 font-medium text-muted-foreground w-36">Framework</th>
                <th className="text-left py-2 pr-4 font-medium text-muted-foreground">Key Insight</th>
                <th className="text-left py-2 font-medium text-muted-foreground hidden md:table-cell">Suggested Strategy</th>
              </tr>
            </thead>
            <tbody>
              {analysisResults.map((item, i) => (
                <tr key={item.framework} className={`border-b border-border/30 ${i % 2 === 0 ? 'bg-muted/10' : ''}`}>
                  <td className="py-3 pr-4 align-top">
                    <Badge variant="outline" className="text-xs font-medium whitespace-nowrap">{item.framework}</Badge>
                  </td>
                  <td className="py-3 pr-4 align-top text-foreground/80 leading-relaxed">{item.keyInsight}</td>
                  <td className="py-3 align-top text-foreground/70 leading-relaxed hidden md:table-cell">{item.suggestedStrategy}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
