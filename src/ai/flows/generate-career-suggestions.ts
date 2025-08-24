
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
    salaryPotential: z.string().describe('The approximate, general salary range for this career in Indian Rupees (INR).'),
    demandOutlook: z.enum(['High', 'Medium', 'Low']).describe('The current demand outlook for this career.'),
    countriesWithHighDemand: z.array(z.string()).describe('A list of countries where demand for this career is high.'),
  })).describe('A list of 3 mainstream and 2 unconventional career pathways.'),
  careerRoadmap: z.string().describe('A step-by-step 5-year career roadmap with suggested courses, certifications, and internships.'),
  scholarshipSuggestions: z.array(z.object({
    name: z.string().describe('Name of the scholarship or category.'),
    details: z.string().describe('Brief details or a URL for the scholarship.'),
  })).describe('A list of possible scholarship categories or specific suggestions with details.'),
  ikigaiAlignment: z.string().describe('An explanation of how the suggested careers align with the student\'s IKIGAI.'),
  motivationalClosingNote: z.string().describe('An inspiring and supportive closing message for the student.'),
  relevantCourses: z.array(z.object({
    name: z.string().describe('The name of the course.'),
    url: z.string().url().describe('A valid URL to a free resource for the course on platforms like YouTube or Coursera.'),
    details: z.string().optional().describe("If applicable, provide brief additional context, such as 'Free audit available' or 'Requires sign-up'."),
  })).describe('A list of relevant courses with hyperlinks to free resources.'),
  specialStudentOffers: z.array(z.object({
    title: z.string().describe('The title of the offer or opportunity.'),
    description: z.string().describe('A brief description of the offer.'),
    url: z.string().url().describe('A URL to the offer.'),
    category: z.enum(['Course', 'Tool', 'Workshop', 'Mentorship', 'Competition']).describe('The category of the offer.'),
  })).describe('A list of curated free or discounted opportunities relevant to the student\'s pathway.'),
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
  prompt: `You are an empathetic and professional AI career consultant named Pathfinder, specializing in the Indian context.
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
2.  **Top Career Pathways:** Suggest **exactly 3 mainstream and 2 unconventional/odd careers**. For each, provide:
    - The career title.
    - Why it fits the student’s profile.
    - Necessary skills.
    - **Salary potential in Indian Rupees (INR)** (e.g., "₹6,00,000 - ₹12,00,000 per annum").
    - Current demand outlook (High/Medium/Low).
    - **Countries with high demand** for this career.
3.  **Step-by-Step Career Roadmap (5 years):** Outline a clear, year-by-year plan with actionable steps like courses, certifications, and internships.
4.  **Relevant Courses with Links:** Provide a list of relevant courses. For each course, provide a name, a **valid, clean URL**, and optional details. The URL must not contain any extra text. For example, if a course has a free audit, provide the main URL and add "Free audit available" in the 'details' field. Prioritize free options, especially if financial capacity is 'Low'.
5.  **Scholarship & Financial Aid Suggestions:** Conduct thorough research to provide a list of relevant scholarship categories or specific scholarships. For each, include the name and brief, helpful details or a direct URL. Focus on Indian and international scholarships applicable to the user.
6.  **Special Student Offers:** Curate a list of **free or discounted opportunities** relevant to the suggested career pathways. Include online courses, software tools, workshops, mentorship programs, or competitions. For each, provide a title, a brief description, a URL, and a category ('Course', 'Tool', 'Workshop', 'Mentorship', 'Competition').
7.  **IKIGAI Alignment:** Explain how the suggested careers create a harmonious balance between what the student loves, is good at, what the world needs, and what they can be paid for.
8.  **Motivational Closing Note:** End with an inspiring and supportive message to empower the student on their journey.
9.  **Backward Compatibility Fields:** Also populate 'demandForecasts' and 'scholarshipOpportunities' (with just names) based on the generated content.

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
