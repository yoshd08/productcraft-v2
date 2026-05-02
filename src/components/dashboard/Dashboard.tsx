'use client';

import type { AnalyzeCaseStudyOutput, FrameworkAnalysisItem } from '@/ai/flows/analyze-case-study';
import type { FrameworkMetaData } from '@/lib/frameworks';
import { getFrameworkMetaData } from '@/lib/frameworks';
import FrameworkDisplayWrapper from './FrameworkDisplayWrapper';
import FrameworkCardRenderer from './renderers/FrameworkCardRenderer';
import FrameworkChartRenderer from './renderers/FrameworkChartRenderer';
import FrameworkFlowRenderer from './renderers/FrameworkFlowRenderer';
import FrameworkMatrixRenderer from './renderers/FrameworkMatrixRenderer';
import SwotAccordion from './renderers/SwotAccordion';
import AnsoffMatrixDisplay from './renderers/AnsoffMatrixDisplay';
import PorterFiveForcesDisplay from './renderers/PorterFiveForcesDisplay';
import BlueOceanDisplay from './renderers/BlueOceanDisplay';
import ValueChainDisplay from './renderers/ValueChainDisplay';
import BcgMatrixDisplay from './renderers/BcgMatrixDisplay';
import TocDisplay from './renderers/TocDisplay';
import SixSigmaDisplay from './renderers/SixSigmaDisplay';
import DesignThinkingDisplay from './renderers/DesignThinkingDisplay';
import LeanStartupDisplay from './renderers/LeanStartupDisplay';
import AgileDisplay from './renderers/AgileDisplay';
import RiceScoreDisplay from './renderers/RiceScoreDisplay';
import AnalysisSummaryTable from './AnalysisSummaryTable';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Printer } from 'lucide-react';

interface DashboardProps {
  analysisResults: AnalyzeCaseStudyOutput | null;
}

export default function Dashboard({ analysisResults }: DashboardProps) {
  if (!analysisResults || analysisResults.length === 0) {
    return null;
  }

  const handlePrint = () => window.print();

  return (
    <section className="mt-8 space-y-8">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <h2 className="text-3xl font-bold font-headline text-primary">
          Framework Analysis
        </h2>
        <Button variant="outline" size="sm" onClick={handlePrint} className="print:hidden flex items-center gap-2">
          <Printer className="h-4 w-4" />
          Export / Print
        </Button>
      </div>

      {/* Cross-framework summary */}
      <AnalysisSummaryTable analysisResults={analysisResults} />

      <h3 className="text-xl font-semibold font-headline text-foreground/80">Detailed Analysis</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 items-start">
        {analysisResults.map((resultItem, index) => {
          const frameworkMeta = getFrameworkMetaData(resultItem.framework as any);

          if (!frameworkMeta) {
            return (
              <Alert variant="destructive" key={`unknown-${index}`} className="md:col-span-2 xl:col-span-3">
                <AlertTitle>Unknown Framework</AlertTitle>
                <AlertDescription>Metadata not found for framework: {resultItem.framework}</AlertDescription>
              </Alert>
            );
          }

          if (resultItem.framework === 'SWOT') {
            return (
              <div key={`swot-container-${index}`} className="md:col-span-1 xl:col-span-1 w-full">
                <SwotAccordion swotData={resultItem} frameworkMeta={frameworkMeta} />
              </div>
            );
          } else if (resultItem.framework === 'RICE') {
            return (
              <div key={`rice-container-${index}`} className="md:col-span-full w-full">
                <RiceScoreDisplay riceData={resultItem} frameworkMeta={frameworkMeta} />
              </div>
            );
          } else if (resultItem.framework === 'Ansoff Matrix') {
            return (
              <div key={`ansoff-container-${index}`} className="md:col-span-1 xl:col-span-1 w-full">
                <AnsoffMatrixDisplay ansoffData={resultItem} frameworkMeta={frameworkMeta} />
              </div>
            );
          } else if (resultItem.framework === 'Five Forces') {
            return (
              <div key={`porter-container-${index}`} className="md:col-span-1 xl:col-span-1 w-full">
                <PorterFiveForcesDisplay porterData={resultItem} frameworkMeta={frameworkMeta} />
              </div>
            );
          } else if (resultItem.framework === 'Blue Ocean Strategy') {
            return (
              <div key={`blueocean-container-${index}`} className="md:col-span-1 xl:col-span-1 w-full">
                <BlueOceanDisplay blueOceanData={resultItem} frameworkMeta={frameworkMeta} />
              </div>
            );
          } else if (resultItem.framework === 'Value Chain') {
            return (
              <div key={`valuechain-container-${index}`} className="md:col-span-full w-full">
                <ValueChainDisplay valueChainData={resultItem} frameworkMeta={frameworkMeta} />
              </div>
            );
          } else if (resultItem.framework === 'BCG Matrix') {
            return (
              <div key={`bcg-container-${index}`} className="md:col-span-full w-full">
                <BcgMatrixDisplay bcgData={resultItem} frameworkMeta={frameworkMeta} />
              </div>
            );
          } else if (resultItem.framework === 'Theory of Constraints') {
            return (
              <div key={`toc-container-${index}`} className="md:col-span-full w-full">
                <TocDisplay tocData={resultItem} frameworkMeta={frameworkMeta} />
              </div>
            );
          } else if (resultItem.framework === 'Six Sigma') {
            return (
              <div key={`sixsigma-container-${index}`} className="md:col-span-full w-full">
                <SixSigmaDisplay sixSigmaData={resultItem} frameworkMeta={frameworkMeta} />
              </div>
            );
          } else if (resultItem.framework === 'Design Thinking') {
            return (
              <div key={`designthinking-container-${index}`} className="md:col-span-full w-full">
                <DesignThinkingDisplay designThinkingData={resultItem} frameworkMeta={frameworkMeta} />
              </div>
            );
          } else if (resultItem.framework === 'Lean Startup') {
            return (
              <div key={`leanstartup-container-${index}`} className="md:col-span-full w-full">
                <LeanStartupDisplay leanData={resultItem} frameworkMeta={frameworkMeta} />
              </div>
            );
          } else if (resultItem.framework === 'Agile') {
            return (
              <div key={`agile-container-${index}`} className="md:col-span-full w-full">
                <AgileDisplay agileData={resultItem} frameworkMeta={frameworkMeta} />
              </div>
            );
          } else {
            const displayData = {
              keyInsight: resultItem.keyInsight,
              suggestedStrategy: resultItem.suggestedStrategy,
            };

            return (
              <FrameworkDisplayWrapper
                key={frameworkMeta.id + index}
                title={frameworkMeta.title}
                description={frameworkMeta.description}
              >
                {frameworkMeta.visualType === 'card' && <FrameworkCardRenderer framework={frameworkMeta} data={displayData} />}
                {frameworkMeta.visualType === 'list' && <FrameworkCardRenderer framework={frameworkMeta} data={displayData} />}
                {frameworkMeta.visualType === 'chart' && <FrameworkChartRenderer framework={frameworkMeta} data={displayData} />}
                {frameworkMeta.visualType === 'flow' && <FrameworkFlowRenderer framework={frameworkMeta} data={displayData} />}
                {frameworkMeta.visualType === 'matrix' && <FrameworkMatrixRenderer framework={frameworkMeta} data={displayData} />}
                {!['card', 'list', 'chart', 'flow', 'matrix'].includes(frameworkMeta.visualType) && (
                  <FrameworkCardRenderer framework={frameworkMeta} data={displayData} />
                )}
              </FrameworkDisplayWrapper>
            );
          }
        })}
      </div>
    </section>
  );
}
