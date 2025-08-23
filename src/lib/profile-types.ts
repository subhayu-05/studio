
import { z } from 'zod';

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
