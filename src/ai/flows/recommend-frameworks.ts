'use server';
/**
 * @fileOverview Recommends product management frameworks based on case study text.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import type { FrameworkName } from '@/lib/constants';
import { FRAMEWORKS_METADATA } from '@/lib/frameworks';

const frameworkNames = FRAMEWORKS_METADATA.map(f => f.id) as [FrameworkName, ...FrameworkName[]];
const FrameworkNameEnum = z.enum(frameworkNames);

const RecommendFrameworksInputSchema = z.object({
  caseStudyText: z.string().describe('The text content of the case study.'),
  count: z.number().int().min(1).max(10).optional().describe('How many frameworks to recommend (default 5).'),
});
export type RecommendFrameworksInput = z.infer<typeof RecommendFrameworksInputSchema>;

const RecommendedFrameworkSchema = z.object({
  id: FrameworkNameEnum.describe('The ID/name of the recommended framework.'),
  score: z.number().min(0).max(1).describe('Relevance score 0.0–1.0.'),
  reason: z.string().describe('Brief justification for the recommendation.'),
});
export type RecommendedFramework = z.infer<typeof RecommendedFrameworkSchema>;

const RecommendFrameworksOutputSchema = z.array(RecommendedFrameworkSchema)
  .describe('Recommended frameworks sorted by relevance, highest first.');
export type RecommendFrameworksOutput = z.infer<typeof RecommendFrameworksOutputSchema>;

export async function recommendFrameworks(input: RecommendFrameworksInput): Promise<RecommendFrameworksOutput> {
  const count = input.count ?? 5;
  const frameworksWithDescriptions = FRAMEWORKS_METADATA.map(f => ({
    name: f.id,
    title: f.title,
    description: f.description,
  }));

  const recommendFrameworksFlow = ai.defineFlow(
    {
      name: 'recommendFrameworksFlow',
      inputSchema: RecommendFrameworksInputSchema,
      outputSchema: RecommendFrameworksOutputSchema,
    },
    async (input: RecommendFrameworksInput) => {
      const prompt = ai.definePrompt({
        name: 'recommendFrameworksPrompt',
        input: { schema: RecommendFrameworksInputSchema },
        output: { schema: RecommendFrameworksOutputSchema },
        prompt: `You are an expert product management consultant. Analyze the case study and recommend the ${count} most relevant frameworks.

Available frameworks:
{{#each frameworksWithDescriptions}}
- {{name}} ({{title}}): {{description}}
{{/each}}

Case Study:
{{{caseStudyText}}}

Return exactly ${count} recommendations as a JSON array, each with:
- "id": exact framework name from the list
- "score": 0.0–1.0 relevance
- "reason": one-sentence justification

Sort by score descending. Return only valid JSON.`,
      });

      const { output } = await prompt({ ...input, frameworksWithDescriptions } as any);
      if (!output || !Array.isArray(output)) {
        throw new Error('AI failed to provide recommendations.');
      }
      return output.slice(0, count) as RecommendFrameworksOutput;
    }
  );

  return recommendFrameworksFlow(input);
}
