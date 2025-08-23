
'use server';

/**
 * @fileOverview This file defines a Genkit flow for analyzing a user's profile,
 * identifying gaps, and providing actionable recommendations.
 */

import { ai } from '@/ai/genkit';
import { AnalyzeUserProfileInputSchema, AnalyzeUserProfileOutputSchema, type AnalyzeUserProfileInput, type AnalyzeUserProfileOutput } from '@/lib/profile-types';

export async function analyzeUserProfile(input: AnalyzeUserProfileInput): Promise<AnalyzeUserProfileOutput> {
  return analyzeUserProfileFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeUserProfilePrompt',
  input: { schema: AnalyzeUserProfileInputSchema },
  output: { schema: AnalyzeUserProfileOutputSchema },
  prompt: `You are the Profile Manager for CareerCompass AI. Your job is to help a student understand and improve their profile.

  **User Profile Data:**
  \`\`\`json
  {{{json profileData}}}
  \`\`\`

  **Your Task:**
  Analyze the provided user profile data and generate a comprehensive report based on the following structure. Be friendly, mentor-like, and precise.

  1.  **Profile Summary:**
      - Create a compact, readable summary grouped by sections (e.g., Personal, Academics, Abilities, Psychology, Logistics, Financial, Preferences, Career Goals).
      - For each field, create a bullet point. Example: "Full Name: Priya Sharma".
      - If a field or an entire section is missing or has no data, list it as "Missing: [Field Name]" and provide 1-2 examples of what's expected.

  2.  **Issues to Fix:**
      - Identify any validation errors, inconsistencies, or contradictions.
      - Examples: Invalid email format, CGPA out of range, or saying they prefer not to stay in a hostel but have a very large relocation radius.
      - List these as clear, actionable bullet points. If there are no issues, return an empty array.

  3.  **IKIGAI Mapping:**
      - **Love:** Summarize from fields like 'interests', 'passions'.
      - **Good At:** Summarize from 'grades_or_CGPA', 'key_subjects', 'skills', 'strengths'.
      - **Needs:** Infer what the world needs based on market demand for their 'target_fields' or 'dream_roles'.
      - **Paid For:** Briefly describe roles/skills with earnings potential related to their goals.
      - **Themes:** Based on the above, suggest 2-4 broad career themes (e.g., "Creative Technology", "Data-Driven Healthcare").

  4.  **Readiness & Gaps:**
      - Based on the user's stated 'dream_roles' or 'target_fields', pick the top 1-2 roles.
      - For each role, calculate a 'readiness' score from 0-100.
      - Identify the top 3 most critical skill, experience, or documentation gaps.
      - Phrase the gaps as clear, actionable next steps. Example: "Build 2 mini-projects using Python and Pandas to create a portfolio." or "Achieve a score of 7.5+ in IELTS for international opportunities."

  5.  **Personalized Offers:**
      - Generate a list of 3-5 **free or special offers** that are directly relevant to the identified gaps and goals.
      - For each offer, provide a title, a brief "why it fits," the expected effort/cost, and a clear action link.
      - Prioritize high-quality, free resources (e.g., a specific Coursera course with an audit option, a relevant YouTube tutorial series, a link to a scholarship database).

  6.  **Questions for You:**
      - Identify the most critical missing pieces of information that prevent you from giving better advice.
      - Formulate these as clear, direct questions.
      - Limit this to a maximum of 3 questions to avoid overwhelming the user. If the profile is very complete, return an empty array.
  `,
});

const analyzeUserProfileFlow = ai.defineFlow(
  {
    name: 'analyzeUserProfileFlow',
    inputSchema: AnalyzeUserProfileInputSchema,
    outputSchema: AnalyzeUserProfileOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
