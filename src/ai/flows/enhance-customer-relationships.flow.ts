'use server';

/**
 * @fileOverview AI-powered CRM automation flow to deepen customer relationships.
 *
 * - enhanceCustomerRelationships - A function that enhances customer relationships using AI.
 * - EnhanceCustomerRelationshipsInput - The input type for the enhanceCustomerRelationships function.
 * - EnhanceCustomerRelationshipsOutput - The return type for the enhanceCustomerRelationships function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EnhanceCustomerRelationshipsInputSchema = z.object({
  customerData: z
    .string()
    .describe('Detailed data about the customer, including demographics, purchase history, and interactions.'),
  marketingCampaign: z
    .string()
    .describe('Description of the current marketing campaign the customer is part of.'),
  businessGoals: z
    .string()
    .describe('Overall business goals, such as increasing customer retention or improving customer satisfaction.'),
});
export type EnhanceCustomerRelationshipsInput = z.infer<typeof EnhanceCustomerRelationshipsInputSchema>;

const EnhanceCustomerRelationshipsOutputSchema = z.object({
  insights: z.string().describe('AI-powered insights about the customer, including needs, preferences, and potential pain points.'),
  leadScore: z.number().describe('A score indicating the likelihood of the customer converting or remaining a loyal customer.'),
  chatbotResponse: z.string().describe('Suggested chatbot response to address the customer’s needs or questions.'),
  recommendations: z
    .string()
    .describe('Personalized recommendations for improving customer satisfaction and retention, such as tailored offers or content.'),
});
export type EnhanceCustomerRelationshipsOutput = z.infer<typeof EnhanceCustomerRelationshipsOutputSchema>;

export async function enhanceCustomerRelationships(input: EnhanceCustomerRelationshipsInput): Promise<EnhanceCustomerRelationshipsOutput> {
  return enhanceCustomerRelationshipsFlow(input);
}

const enhanceCustomerRelationshipsPrompt = ai.definePrompt({
  name: 'enhanceCustomerRelationshipsPrompt',
  input: {schema: EnhanceCustomerRelationshipsInputSchema},
  output: {schema: EnhanceCustomerRelationshipsOutputSchema},
  prompt: `You are an AI-powered CRM assistant helping to deepen customer relationships.

  Analyze the provided customer data, current marketing campaign, and business goals to provide actionable insights, a lead score, a suggested chatbot response, and personalized recommendations.

  Customer Data: {{{customerData}}}
  Marketing Campaign: {{{marketingCampaign}}}
  Business Goals: {{{businessGoals}}}

  Provide the following outputs:

  - Insights: AI-powered insights about the customer, including needs, preferences, and potential pain points.
  - Lead Score: A score (between 0 and 100) indicating the likelihood of the customer converting or remaining a loyal customer. Just provide the number, don't include any other words.
  - Chatbot Response: A suggested chatbot response to address the customer’s needs or questions.
  - Recommendations: Personalized recommendations for improving customer satisfaction and retention, such as tailored offers or content.
  Consider all information to maximize customer satisfaction and retention.`,
});

const enhanceCustomerRelationshipsFlow = ai.defineFlow(
  {
    name: 'enhanceCustomerRelationshipsFlow',
    inputSchema: EnhanceCustomerRelationshipsInputSchema,
    outputSchema: EnhanceCustomerRelationshipsOutputSchema,
  },
  async input => {
    const {output} = await enhanceCustomerRelationshipsPrompt(input);
    return output!;
  }
);
