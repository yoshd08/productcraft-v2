'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import StudyWiseClientPage from '@/components/studywise/StudyWiseClientPage';
import BrandAnalysisClientPage from '@/components/brand-analysis/BrandAnalysisClientPage';
import AppLayout from "@/components/layout/AppLayout";
import { BookOpen, Building2 } from 'lucide-react';

export default function DashboardPage() {
  return (
    <AppLayout>
      <div className="space-y-10">
        <section className="text-center pt-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-primary font-headline">
            Unlock Business Insights with AI
          </h1>
          <p className="text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto">
            Analyse case studies with 21 PM frameworks, or perform a deep-dive brand audit — all powered by AI.
          </p>
        </section>

        <Tabs defaultValue="analyze" className="w-full">
          <TabsList className="grid w-full grid-cols-2 max-w-lg mx-auto">
            <TabsTrigger value="analyze" className="flex items-center gap-2">
              <BookOpen className="h-4 w-4" />
              Case Study Analysis
            </TabsTrigger>
            <TabsTrigger value="brand" className="flex items-center gap-2">
              <Building2 className="h-4 w-4" />
              Brand Analysis
            </TabsTrigger>
          </TabsList>
          <TabsContent value="analyze" className="mt-8">
            <StudyWiseClientPage />
          </TabsContent>
          <TabsContent value="brand" className="mt-8">
            <BrandAnalysisClientPage />
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
}
