'use server';
/**
 * @fileOverview An AI agent that predicts optimal email send times and engagement rates.
 *
 * - optimizeEmailSendTimes - A function that handles the email send time optimization process.
 * - OptimizeEmailSendTimesInput - The input type for the optimizeEmailSendTimes function.
 * - OptimizeEmailSendTimesOutput - The return type for the optimizeEmailSendTimes function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OptimizeEmailSendTimesInputSchema = z.object({
  emailContent: z.string().describe('The content of the email to be sent.'),
  targetAudience: z.string().describe('Description of the target audience for the email.'),
  pastCampaignData: z.string().optional().describe('Data from past email campaigns, if available.'),
});
export type OptimizeEmailSendTimesInput = z.infer<typeof OptimizeEmailSendTimesInputSchema>;

const OptimizeEmailSendTimesOutputSchema = z.object({
  optimalSendTime: z.string().describe('The predicted optimal time to send the email (e.g., "Tuesday at 2:00 PM").'),
  predictedEngagementRate: z.number().describe('The predicted engagement rate (e.g., 0.15 for 15%).'),
  rationale: z.string().describe('Explanation of why this send time is optimal, considering content, audience, and past data.'),
});
export type OptimizeEmailSendTimesOutput = z.infer<typeof OptimizeEmailSendTimesOutputSchema>;

export async function optimizeEmailSendTimes(input: OptimizeEmailSendTimesInput): Promise<OptimizeEmailSendTimesOutput> {
  return optimizeEmailSendTimesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'optimizeEmailSendTimesPrompt',
  input: {schema: OptimizeEmailSendTimesInputSchema},
  output: {schema: OptimizeEmailSendTimesOutputSchema},
  prompt: `You are an expert email marketing strategist. Analyze the email content, target audience, and past campaign data (if available) to predict the optimal time to send the email and the expected engagement rate.

Email Content: {{{emailContent}}}
Target Audience: {{{targetAudience}}}
Past Campaign Data: {{{pastCampaignData}}}

Provide a rationale for your recommendation based on your analysis. Return the optimal send time, predicted engagement rate, and the rationale in the json format.
`,
});

const optimizeEmailSendTimesFlow = ai.defineFlow(
  {
    name: 'optimizeEmailSendTimesFlow',
    inputSchema: OptimizeEmailSendTimesInputSchema,
    outputSchema: OptimizeEmailSendTimesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
