'use server';

/**
 * @fileOverview This file defines a Genkit flow for analyzing a user's profile,
 * identifying gaps, and providing actionable recommendations.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Input schema should accept a flexible user profile object
export const AnalyzeUserProfileInputSchema = z.object({
  profileData: z.any().describe('A flexible object containing all available user profile data.'),
});
export type AnalyzeUserProfileInput = z.infer<typeof AnalyzeUserProfileInputSchema>;

// Output schema is structured according to the "Profile Manager" requirements
export const AnalyzeUserProfileOutputSchema = z.object({
  summary: z.array(z.object({
    section: z.string(),
    details: z.array(z.string()),
  })).describe('A compact, readable summary grouped by sections like Personal, Academics, etc.'),
  issuesToFix: z.array(z.string()).describe('A list of validation errors, contradictions, or formatting issues found in the profile.'),
  ikigai: z.object({
    love: z.string().describe("Summary of what the user loves, based on their interests and passions."),
    goodAt: z.string().describe("Summary of what the user is good at, based on skills, grades, and strengths."),
    needs: z.string().describe("What the world needs, based on the market demand of their stated fields."),
    paidFor: z.string().describe("What the user can be paid for, based on roles with earning potential."),
    themes: z.array(z.string()).describe("2-4 aligned role themes based on the IKIGAI analysis."),
  }).describe("The user's IKIGAI mapping."),
  readiness: z.array(z.object({
    role: z.string().describe("The target role being analyzed."),
    score: z.number().min(0).max(100).describe("A readiness score from 0-100 for this role."),
    gaps: z.array(z.string()).describe("The top 3 most critical skill or documentation gaps for this role."),
  })).describe("Readiness score and gaps for the user's top 1-3 intended roles."),
  offers: z.array(z.object({
    title: z.string().describe("Title of the offer."),
    why: z.string().describe("Why this offer is relevant to the user's gaps and goals."),
    effort: z.string().describe("Expected time commitment or cost (e.g., '2 hours', 'Free', 'Discounted')."),
    action: z.object({
      label: z.string().describe("The call-to-action text for the button/link (e.g., 'View Course')."),
      url: z.string().url().describe("The URL for the action."),
    }),
  })).describe("A list of up to 5 personalized, relevant offers."),
  questions: z.array(z.string()).describe("A list of specific, prioritized questions to ask the user to fill in critical missing information."),
});

export type AnalyzeUserProfileOutput = z.infer<typeof AnalyzeUserProfileOutputSchema>;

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
