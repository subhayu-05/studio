'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating personalized career suggestions based on user profile data.
 *
 * - generateCareerSuggestions - A function that takes user profile data as input and returns personalized career suggestions.
 * - GenerateCareerSuggestionsInput - The input type for the generateCareerSuggestions function.
 * - GenerateCareerSuggestionsOutput - The return type for the generateCareerSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCareerSuggestionsInputSchema = z.object({
  academicPerformance: z
    .string()
    .describe('The academic performance of the user.'),
  mbtiType: z.string().describe('The MBTI type of the user.'),
  physicalAbility: z
    .string()
    .describe('The physical abilities and limitations of the user.'),
  hostelPreference: z
    .string()
    .describe('The hostel preferences of the user.'),
  financialCapacity: z
    .string()
    .describe('The financial capacity of the user.'),
  interests: z.string().describe('The interests of the user.'),
  values: z.string().describe('The values of the user.'),
  passions: z.string().describe('The passions of the user.'),
  skills: z.string().describe('The skills of the user.'),
});

export type GenerateCareerSuggestionsInput = z.infer<
  typeof GenerateCareerSuggestionsInputSchema
>;

const GenerateCareerSuggestionsOutputSchema = z.object({
  careerPathways: z.array(z.string()).describe('A list of career pathways.'),
  relevantCourses: z.array(z.string()).describe('A list of relevant courses.'),
  scholarshipOpportunities: z
    .array(z.string())
    .describe('A list of scholarship opportunities.'),
  demandForecasts: z.array(z.string()).describe('A list of demand forecasts.'),
  alternativeCareerOptions: z
    .array(z.string())
    .describe('A list of alternative career options.'),
});

export type GenerateCareerSuggestionsOutput = z.infer<
  typeof GenerateCareerSuggestionsOutputSchema
>;

export async function generateCareerSuggestions(
  input: GenerateCareerSuggestionsInput
): Promise<GenerateCareerSuggestionsOutput> {
  return generateCareerSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCareerSuggestionsPrompt',
  input: {schema: GenerateCareerSuggestionsInputSchema},
  output: {schema: GenerateCareerSuggestionsOutputSchema},
  prompt: `You are an AI career counselor. Analyze the following user profile data and generate personalized career pathways with relevant courses, scholarship opportunities, and demand forecasts.

Consider the user's IKIGAI (what they love, what they are good at, what the world needs, what they can be paid for) in your suggestions.

Academics: {{{academicPerformance}}}
MBTI Type: {{{mbtiType}}}
Physical Ability: {{{physicalAbility}}}
Hostel Preference: {{{hostelPreference}}}
Financial Capacity: {{{financialCapacity}}}
Interests: {{{interests}}}
Values: {{{values}}}
Passions: {{{passions}}}
Skills: {{{skills}}}

Based on this information, suggest career pathways, relevant courses, scholarship opportunities, demand forecasts, and alternative career options.

Format the output as a JSON object matching the GenerateCareerSuggestionsOutputSchema. Make sure the alternativeCareerOptions should still align with the user's aptitude and IKIGAI principles.
`,
});

const generateCareerSuggestionsFlow = ai.defineFlow(
  {
    name: 'generateCareerSuggestionsFlow',
    inputSchema: GenerateCareerSuggestionsInputSchema,
    outputSchema: GenerateCareerSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
