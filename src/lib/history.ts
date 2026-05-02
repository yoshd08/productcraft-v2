import type { FrameworkName } from './constants';
import type { AnalyzeCaseStudyOutput } from '@/ai/flows/analyze-case-study';

export interface AnalysisHistoryEntry {
  id: string;
  title: string;
  frameworks: FrameworkName[];
  result: AnalyzeCaseStudyOutput;
  createdAt: number;
}

const STORAGE_KEY = 'productcraft_history';
const MAX_ENTRIES = 20;

export function loadHistory(): AnalysisHistoryEntry[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveHistoryEntry(entry: Omit<AnalysisHistoryEntry, 'id' | 'createdAt'>): AnalysisHistoryEntry {
  const newEntry: AnalysisHistoryEntry = {
    ...entry,
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    createdAt: Date.now(),
  };
  const existing = loadHistory();
  const updated = [newEntry, ...existing].slice(0, MAX_ENTRIES);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Quota exceeded — clear old entries
    localStorage.setItem(STORAGE_KEY, JSON.stringify([newEntry]));
  }
  return newEntry;
}

export function deleteHistoryEntry(id: string): void {
  const existing = loadHistory();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(existing.filter(e => e.id !== id)));
}

export function clearHistory(): void {
  localStorage.removeItem(STORAGE_KEY);
}

export function titleFromText(text: string): string {
  const firstLine = text.split('\n').find(l => l.trim().length > 0) || text;
  return firstLine.trim().slice(0, 60) + (firstLine.trim().length > 60 ? '…' : '');
}
