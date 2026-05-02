'use client';

import { useState } from 'react';
import CaseStudyInputForm from './CaseStudyInputForm';
import Dashboard from '@/components/dashboard/Dashboard';
import FrameworkSelectionStep from './FrameworkSelectionStep';
import AnalysisHistoryPanel from './AnalysisHistoryPanel';
import { analyzeCaseStudy, type AnalyzeCaseStudyInput, type AnalyzeCaseStudyOutput } from '@/ai/flows/analyze-case-study';
import { recommendFrameworks, type RecommendFrameworksInput, type RecommendFrameworksOutput, type RecommendedFramework } from '@/ai/flows/recommend-frameworks';
import type { FrameworkName } from '@/lib/constants';
import { saveHistoryEntry, titleFromText, type AnalysisHistoryEntry } from '@/lib/history';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Terminal } from 'lucide-react';

type PageStep = 'input' | 'suggestions' | 'dashboard';

export default function StudyWiseClientPage() {
  const [currentStep, setCurrentStep] = useState<PageStep>('input');
  const [caseStudyText, setCaseStudyText] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [selectedFrameworks, setSelectedFrameworks] = useState<FrameworkName[]>([]);
  const [recommendedFrameworks, setRecommendedFrameworks] = useState<RecommendedFramework[]>([]);
  const [analysisResult, setAnalysisResult] = useState<AnalyzeCaseStudyOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const handleGetSuggestions = async () => {
    if (!caseStudyText.trim()) {
      toast({ title: 'Input Error', description: 'Case study text cannot be empty.', variant: 'destructive' });
      return;
    }
    setIsLoading(true);
    setLoadingMessage('Getting AI framework suggestions…');
    setError(null);
    setRecommendedFrameworks([]);

    try {
      const recommendations = await recommendFrameworks({ caseStudyText });
      setRecommendedFrameworks(recommendations || []);
      setSelectedFrameworks((recommendations || []).map(rec => rec.id as FrameworkName));
      setCurrentStep('suggestions');
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred during recommendation.';
      setError(errorMessage);
      toast({ title: 'Recommendation Failed', description: errorMessage, variant: 'destructive' });
    } finally {
      setIsLoading(false);
      setLoadingMessage('');
    }
  };

  const handleFrameworkSelectionChange = (framework: FrameworkName, isSelected: boolean) => {
    setSelectedFrameworks(prev =>
      isSelected ? [...prev, framework] : prev.filter(f => f !== framework)
    );
  };

  const handleConfirmSelectionAndAnalyze = async () => {
    if (selectedFrameworks.length === 0) {
      toast({ title: 'Input Error', description: 'Please select at least one framework.', variant: 'destructive' });
      return;
    }

    setIsLoading(true);
    setLoadingMessage(`Running analysis across ${selectedFrameworks.length} framework${selectedFrameworks.length !== 1 ? 's' : ''}…`);
    setError(null);
    setAnalysisResult(null);

    const input: AnalyzeCaseStudyInput = {
      caseStudyText,
      frameworks: selectedFrameworks as AnalyzeCaseStudyInput['frameworks'],
      imageUrl: imageUrl || undefined,
    };

    try {
      const result = await analyzeCaseStudy(input);
      setAnalysisResult(result);

      // Auto-save to history
      saveHistoryEntry({
        title: titleFromText(caseStudyText),
        frameworks: selectedFrameworks,
        result,
      });

      setCurrentStep('dashboard');
      toast({ title: 'Analysis complete', description: `${selectedFrameworks.length} frameworks analyzed and saved to history.` });
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred during analysis.';
      setError(errorMessage);
      toast({ title: 'Analysis Failed', description: errorMessage, variant: 'destructive' });
    } finally {
      setIsLoading(false);
      setLoadingMessage('');
    }
  };

  const handleImageFileChange = (file: File) => {
    if (file.size > 4 * 1024 * 1024) {
      toast({ title: 'File Too Large', description: 'Image size should not exceed 4MB.', variant: 'destructive' });
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => setImageUrl(reader.result as string);
    reader.onerror = () => toast({ title: 'File Read Error', description: 'There was an error reading the image file.', variant: 'destructive' });
    reader.readAsDataURL(file);
  };

  const handleRestoreFromHistory = (entry: AnalysisHistoryEntry) => {
    setAnalysisResult(entry.result);
    setSelectedFrameworks(entry.frameworks);
    setCurrentStep('dashboard');
    toast({ title: 'Analysis restored', description: entry.title });
  };

  const handleBackToInput = () => {
    setCurrentStep('input');
    setAnalysisResult(null);
    setRecommendedFrameworks([]);
    setError(null);
  };

  const handleBackToSuggestions = () => {
    setCurrentStep('suggestions');
    setAnalysisResult(null);
    setError(null);
  };

  return (
    <div className="space-y-8">
      {/* History panel — always visible */}
      <AnalysisHistoryPanel onRestore={handleRestoreFromHistory} />

      <p className="text-lg text-center text-foreground/80 max-w-2xl mx-auto">
        {currentStep === 'input' && 'Paste your case study or upload a file. AI will suggest the most relevant PM frameworks.'}
        {currentStep === 'suggestions' && 'Review the AI-suggested frameworks or customise your selection.'}
        {currentStep === 'dashboard' && 'Explore the AI-powered analysis of your case study.'}
      </p>

      {/* Loading indicator */}
      {isLoading && loadingMessage && (
        <div className="flex items-center justify-center gap-3 py-4">
          <div className="h-4 w-4 rounded-full border-2 border-primary border-t-transparent animate-spin" />
          <span className="text-sm text-muted-foreground">{loadingMessage}</span>
        </div>
      )}

      {error && (
        <Alert variant="destructive">
          <Terminal className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {currentStep === 'input' && (
        <CaseStudyInputForm
          caseStudyText={caseStudyText}
          setCaseStudyText={setCaseStudyText}
          imageUrl={imageUrl}
          setImageUrl={setImageUrl}
          onImageFileChange={handleImageFileChange}
          onSubmit={handleGetSuggestions}
          isLoading={isLoading}
        />
      )}

      {currentStep === 'suggestions' && (
        <>
          <Button variant="outline" onClick={handleBackToInput} className="mb-4">← Back to Case Study Input</Button>
          <FrameworkSelectionStep
            recommendedFrameworks={recommendedFrameworks}
            selectedFrameworks={selectedFrameworks}
            onFrameworkSelectionChange={handleFrameworkSelectionChange}
            onConfirmSelection={handleConfirmSelectionAndAnalyze}
            isLoadingConfirmation={isLoading}
            caseStudyTextPresent={!!caseStudyText.trim()}
          />
        </>
      )}

      {currentStep === 'dashboard' && analysisResult && (
        <>
          <Button variant="outline" onClick={handleBackToSuggestions} className="mb-4">← Back to Framework Selection</Button>
          <Dashboard analysisResults={analysisResult} />
        </>
      )}

      {currentStep === 'dashboard' && !analysisResult && !isLoading && (
        <Alert variant="default">
          <AlertTitle>Analysis Incomplete</AlertTitle>
          <AlertDescription>
            Something went wrong and the results are unavailable.{' '}
            <Button variant="link" onClick={handleBackToSuggestions} className="p-0 h-auto">Go back</Button>
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
}
