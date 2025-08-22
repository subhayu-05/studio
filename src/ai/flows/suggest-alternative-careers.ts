'use server';

/**
 * @fileOverview Suggests unconventional career options based on user aptitude and IKIGAI principles.
 *
 * - suggestAlternativeCareers - A function that handles the suggestion of alternative careers.
 * - SuggestAlternativeCareersInput - The input type for the suggestAlternativeCareers function.
 * - SuggestAlternativeCareersOutput - The return type for the suggestAlternativeCareers function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestAlternativeCareersInputSchema = z.object({
  aptitude: z.string().describe('A description of the user\'s aptitudes and skills.'),
  ikigaiPrinciples: z.string().describe('A description of the user\'s IKIGAI principles.'),
});
export type SuggestAlternativeCareersInput = z.infer<typeof SuggestAlternativeCareersInputSchema>;

const SuggestAlternativeCareersOutputSchema = z.object({
  alternativeCareers: z.array(
    z.object({
      careerName: z.string().describe('The name of the alternative career.'),
      careerDescription: z.string().describe('A brief description of the career and its alignment with the user\'s profile.'),
    })
  ).describe('A list of alternative career suggestions.'),
});
export type SuggestAlternativeCareersOutput = z.infer<typeof SuggestAlternativeCareersOutputSchema>;

export async function suggestAlternativeCareers(input: SuggestAlternativeCareersInput): Promise<SuggestAlternativeCareersOutput> {
  return suggestAlternativeCareersFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestAlternativeCareersPrompt',
  input: {schema: SuggestAlternativeCareersInputSchema},
  output: {schema: SuggestAlternativeCareersOutputSchema},
  prompt: `You are a career counselor specializing in unconventional career paths. Given the user's aptitudes and IKIGAI principles, suggest some alternative career options that they may not have considered.

Aptitudes: {{{aptitude}}}
IKIGAI Principles: {{{ikigaiPrinciples}}}

Consider careers such as referee, athlete, artist, and other non-traditional options. Explain how each suggested career aligns with the user's aptitude and IKIGAI principles.

Format your response as a JSON array of career suggestions, including a career name and a brief description.
`,
});

const suggestAlternativeCareersFlow = ai.defineFlow(
  {
    name: 'suggestAlternativeCareersFlow',
    inputSchema: SuggestAlternativeCareersInputSchema,
    outputSchema: SuggestAlternativeCareersOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
