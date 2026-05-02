'use client';

import { useState, useEffect } from 'react';
import { loadHistory, deleteHistoryEntry, clearHistory, type AnalysisHistoryEntry } from '@/lib/history';
import type { AnalyzeCaseStudyOutput } from '@/ai/flows/analyze-case-study';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { History, Trash2, RotateCcw, Clock } from 'lucide-react';

interface AnalysisHistoryPanelProps {
  onRestore: (entry: AnalysisHistoryEntry) => void;
}

function timeAgo(ts: number): string {
  const diff = Math.floor((Date.now() - ts) / 1000);
  if (diff < 60) return 'just now';
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

export default function AnalysisHistoryPanel({ onRestore }: AnalysisHistoryPanelProps) {
  const [history, setHistory] = useState<AnalysisHistoryEntry[]>([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setHistory(loadHistory());
  }, [open]);

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    deleteHistoryEntry(id);
    setHistory(loadHistory());
  };

  const handleClearAll = () => {
    clearHistory();
    setHistory([]);
  };

  if (!open) {
    const count = loadHistory().length;
    return (
      <Button
        variant="outline"
        size="sm"
        className="flex items-center gap-2"
        onClick={() => setOpen(true)}
      >
        <History className="h-4 w-4" />
        History {count > 0 && <Badge variant="secondary" className="ml-1">{count}</Badge>}
      </Button>
    );
  }

  return (
    <Card className="mb-6 border-border/50">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base flex items-center gap-2">
            <History className="h-4 w-4 text-primary" />
            Analysis History
          </CardTitle>
          <div className="flex gap-2">
            {history.length > 0 && (
              <Button variant="ghost" size="sm" onClick={handleClearAll} className="text-destructive hover:text-destructive h-7 text-xs">
                Clear all
              </Button>
            )}
            <Button variant="ghost" size="sm" onClick={() => setOpen(false)} className="h-7 text-xs">
              Close
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        {history.length === 0 ? (
          <p className="text-sm text-muted-foreground py-4 text-center">No saved analyses yet. Run your first analysis to see it here.</p>
        ) : (
          <ScrollArea className="max-h-72">
            <div className="space-y-2">
              {history.map((entry) => (
                <div
                  key={entry.id}
                  className="flex items-start justify-between p-3 rounded-lg border border-border/50 hover:border-primary/40 hover:bg-muted/30 transition-all cursor-pointer group"
                  onClick={() => { onRestore(entry); setOpen(false); }}
                >
                  <div className="flex-1 min-w-0 pr-2">
                    <p className="text-sm font-medium truncate">{entry.title}</p>
                    <div className="flex items-center gap-2 mt-1 flex-wrap">
                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        {timeAgo(entry.createdAt)}
                      </span>
                      {entry.frameworks.slice(0, 3).map(f => (
                        <Badge key={f} variant="outline" className="text-xs py-0 px-1">{f}</Badge>
                      ))}
                      {entry.frameworks.length > 3 && (
                        <span className="text-xs text-muted-foreground">+{entry.frameworks.length - 3} more</span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 opacity-0 group-hover:opacity-100 text-primary"
                      title="Restore this analysis"
                      onClick={(e) => { e.stopPropagation(); onRestore(entry); setOpen(false); }}
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 opacity-0 group-hover:opacity-100 text-destructive"
                      title="Delete"
                      onClick={(e) => handleDelete(entry.id, e)}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        )}
      </CardContent>
    </Card>
  );
}
