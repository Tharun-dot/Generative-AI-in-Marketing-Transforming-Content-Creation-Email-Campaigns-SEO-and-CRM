'use server';

/**
 * @fileOverview A flow to predict high-performing keywords for SEO optimization.
 *
 * - predictKeywords - A function that predicts high-performing keywords.
 * - PredictKeywordsInput - The input type for the predictKeywords function.
 * - PredictKeywordsOutput - The return type for the predictKeywords function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictKeywordsInputSchema = z.object({
  topic: z.string().describe('The topic for which to predict keywords.'),
  targetAudience: z.string().describe('The target audience for the content.'),
  contentType: z.string().describe('The type of content (e.g., blog post, article, video).'),
});
export type PredictKeywordsInput = z.infer<typeof PredictKeywordsInputSchema>;

const PredictKeywordsOutputSchema = z.object({
  keywords: z.array(z.string()).describe('An array of predicted high-performing keywords.'),
  reasoning: z
    .string()
    .describe(
      'The reasoning behind the keyword predictions, including search volume and relevance.'
    ),
});
export type PredictKeywordsOutput = z.infer<typeof PredictKeywordsOutputSchema>;

export async function predictKeywords(input: PredictKeywordsInput): Promise<PredictKeywordsOutput> {
  return predictKeywordsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictKeywordsPrompt',
  input: {schema: PredictKeywordsInputSchema},
  output: {schema: PredictKeywordsOutputSchema},
  prompt: `You are an expert SEO specialist. Your goal is to predict high-performing keywords for a given topic, considering the target audience and content type.\n\nTopic: {{{topic}}}\nTarget Audience: {{{targetAudience}}}\nContent Type: {{{contentType}}}\n\nConsider search volume, relevance, and competition when predicting keywords. Explain your reasoning for each keyword prediction.\n\nOutput the keywords as an array of strings and provide a detailed explanation of your reasoning, including search volume and relevance estimates (if available).`,
});

const predictKeywordsFlow = ai.defineFlow(
  {
    name: 'predictKeywordsFlow',
    inputSchema: PredictKeywordsInputSchema,
    outputSchema: PredictKeywordsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
