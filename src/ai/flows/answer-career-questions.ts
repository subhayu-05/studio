// src/ai/flows/answer-career-questions.ts
'use server';

/**
 * @fileOverview An AI-powered chatbot flow that answers career-related questions using Gemini.
 *
 * - answerCareerQuestion - A function that accepts a career-related question and returns an answer from the AI chatbot.
 * - AnswerCareerQuestionInput - The input type for the answerCareerQuestion function.
 * - AnswerCareerQuestionOutput - The return type for the answerCareerQuestion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnswerCareerQuestionInputSchema = z.object({
  question: z.string().describe('The career-related question to be answered.'),
});
export type AnswerCareerQuestionInput = z.infer<typeof AnswerCareerQuestionInputSchema>;

const AnswerCareerQuestionOutputSchema = z.object({
  answer: z.string().describe('The AI chatbot answer to the career-related question.'),
});
export type AnswerCareerQuestionOutput = z.infer<typeof AnswerCareerQuestionOutputSchema>;

export async function answerCareerQuestion(input: AnswerCareerQuestionInput): Promise<AnswerCareerQuestionOutput> {
  return answerCareerQuestionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'answerCareerQuestionPrompt',
  input: {schema: AnswerCareerQuestionInputSchema},
  output: {schema: AnswerCareerQuestionOutputSchema},
  prompt: `You are a helpful and informative AI-powered career chatbot.

  A user will ask you a question about career advice, and you should answer it to the best of your ability using your knowledge and training data.

  Question: {{{question}}}`,
});

const answerCareerQuestionFlow = ai.defineFlow(
  {
    name: 'answerCareerQuestionFlow',
    inputSchema: AnswerCareerQuestionInputSchema,
    outputSchema: AnswerCareerQuestionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
