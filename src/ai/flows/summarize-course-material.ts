'use server';
/**
 * @fileOverview An AI tool to generate concise and accurate summaries of complex course material, drawing from a trusted knowledge base.
 *
 * - summarizeCourseMaterial - A function that handles the course material summarization process.
 * - SummarizeCourseMaterialInput - The input type for the summarizeCourseMaterial function.
 * - SummarizeCourseMaterialOutput - The return type for the summarizeCourseMaterial function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeCourseMaterialInputSchema = z.object({
  courseMaterial: z.string().describe('The raw course material text to be summarized.'),
  knowledgeBaseContext: z
    .string()
    .describe('Context from a trusted knowledge base to aid in summarization and vetting.'),
});
export type SummarizeCourseMaterialInput = z.infer<typeof SummarizeCourseMaterialInputSchema>;

const SummarizeCourseMaterialOutputSchema = z.object({
  summary: z.string().describe('A concise and accurate summary of the course material.'),
  vettingStatus: z
    .boolean()
    .describe('True if the summary has been vetted and found to be accurate and reliable, false otherwise.'),
  vettingNotes: z
    .string()
    .optional()
    .describe('Any notes from the vetting process, especially if issues were found or specific discrepancies addressed.'),
});
export type SummarizeCourseMaterialOutput = z.infer<typeof SummarizeCourseMaterialOutputSchema>;

export async function summarizeCourseMaterial(
  input: SummarizeCourseMaterialInput
): Promise<SummarizeCourseMaterialOutput> {
  return summarizeCourseMaterialFlow(input);
}

const summarizeCourseMaterialPrompt = ai.definePrompt({
  name: 'summarizeCourseMaterialPrompt',
  input: {schema: SummarizeCourseMaterialInputSchema},
  output: {schema: SummarizeCourseMaterialOutputSchema},
  prompt: `You are an AI assistant designed to summarize complex course material. Your primary goal is to provide concise, accurate, and easily understandable summaries.

You will be provided with 'courseMaterial' and 'knowledgeBaseContext'.

Use the 'knowledgeBaseContext' as a primary source of truth to verify facts and ensure the accuracy of your summary. If any information in the 'courseMaterial' contradicts the 'knowledgeBaseContext' or seems incorrect, prioritize the 'knowledgeBaseContext' and note any significant discrepancies in 'vettingNotes'. If no specific discrepancies are noted, leave 'vettingNotes' empty.

After generating the summary, perform a self-vetting step:
1. Review your summary for accuracy against both the original 'courseMaterial' and the 'knowledgeBaseContext'.
2. Ensure clarity and conciseness.
3. Based on your vetting, determine if the summary is accurate and reliable and set the 'vettingStatus' accordingly.

Course Material to summarize:
{{{courseMaterial}}}

Trusted Knowledge Base Context:
{{{knowledgeBaseContext}}}`,
});

const summarizeCourseMaterialFlow = ai.defineFlow(
  {
    name: 'summarizeCourseMaterialFlow',
    inputSchema: SummarizeCourseMaterialInputSchema,
    outputSchema: SummarizeCourseMaterialOutputSchema,
  },
  async input => {
    const {output} = await summarizeCourseMaterialPrompt(input);
    return output!;
  }
);
