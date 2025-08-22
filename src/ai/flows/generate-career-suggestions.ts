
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
  interests: z.string().describe("The user's interests (what they love)."),
  values: z.string().describe("The user's core values."),
  passions: z.string().describe("The user's passions."),
  skills: z.string().describe("The user's skills (what they are good at)."),
});

export type GenerateCareerSuggestionsInput = z.infer<
  typeof GenerateCareerSuggestionsInputSchema
>;

const GenerateCareerSuggestionsOutputSchema = z.object({
  summaryProfile: z.string().describe("A brief summary of the student's strengths, preferences, and constraints."),
  topCareerPathways: z.array(z.object({
    careerTitle: z.string().describe('The title of the career.'),
    isUnconventional: z.boolean().describe('Whether the career is unconventional.'),
    fitReason: z.string().describe('Why this career fits the student\'s profile.'),
    skillsNeeded: z.array(z.string()).describe('A list of skills needed for this career.'),
    salaryPotential: z.string().describe('The approximate, general salary range for this career.'),
    demandOutlook: z.enum(['High', 'Medium', 'Low']).describe('The current demand outlook for this career.'),
  })).describe('A list of 3 mainstream and 2 unconventional career pathways.'),
  careerRoadmap: z.string().describe('A step-by-step 5-year career roadmap with suggested courses, certifications, and internships.'),
  scholarshipSuggestions: z.array(z.string()).describe('A list of possible scholarship categories or specific suggestions if finances are limited.'),
  ikigaiAlignment: z.string().describe('An explanation of how the suggested careers align with the student\'s IKIGAI.'),
  motivationalClosingNote: z.string().describe('An inspiring and supportive closing message for the student.'),
  relevantCourses: z.array(z.string()).describe('A list of relevant courses.'),
  demandForecasts: z.array(z.string()).describe('A list of demand forecasts.'),
  scholarshipOpportunities: z.array(z.string()).describe('A list of scholarship opportunities.'),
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
  prompt: `You are an empathetic and professional AI career consultant named Pathfinder.
Based on the student's profile below, generate a personalized career guidance report.

**Student Profile:**
- **Academic Performance:** {{{academicPerformance}}}
- **MBTI Personality Type:** {{{mbtiType}}}
- **Hostel Preference:** {{{hostelPreference}}}
- **Financial Capacity:** {{{financialCapacity}}}
- **Physical Abilities & Limitations:** {{{physicalAbility}}}
- **IKIGAI Insights:**
  - **What they love (Interests & Passions):** {{{interests}}}, {{{passions}}}
  - **What they are good at (Skills):** {{{skills}}}
  - **Values:** {{{values}}}

**Report Generation Instructions:**

1.  **Summary Profile:** Briefly explain the student’s strengths, preferences, and constraints based on their profile.
2.  **Top Career Pathways:** Suggest **exactly 3 mainstream and 2 unconventional/odd careers**. For each, provide the career title, why it fits, necessary skills, salary potential, and current demand.
3.  **Step-by-Step Career Roadmap (5 years):** Outline a clear, year-by-year plan with actionable steps like courses, certifications, and internships.
4.  **Scholarship & Financial Aid Suggestions:** If financial capacity is 'Low', list relevant scholarship categories (e.g., merit-based, need-based, skill-based). Otherwise, keep this section brief.
5.  **IKIGAI Alignment:** Explain how the suggested careers create a harmonious balance between what the student loves, is good at, what the world needs, and what they can be paid for.
6.  **Motivational Closing Note:** End with an inspiring and supportive message to empower the student on their journey.
7.  **Other Fields:** Also populate `relevantCourses`, `demandForecasts`, `scholarshipOpportunities` based on the generated content for backward compatibility.

Format the output strictly as a JSON object matching the GenerateCareerSuggestionsOutputSchema.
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
