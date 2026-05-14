'use server';
/**
 * @fileOverview Provides a concise explanation for quiz answers, helping players understand correct answers and learn from mistakes.
 *
 * - personalizedAnswerExplanation - A function that generates a personalized explanation for a quiz answer.
 * - PersonalizedAnswerExplanationInput - The input type for the personalizedAnswerExplanation function.
 * - PersonalizedAnswerExplanationOutput - The return type for the personalizedAnswerExplanation function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const PersonalizedAnswerExplanationInputSchema = z.object({
  question: z.string().describe('The quiz question.'),
  userAnswer: z.string().describe('The answer provided by the user.'),
  correctAnswer: z.string().describe('The correct answer to the quiz question.'),
});
export type PersonalizedAnswerExplanationInput = z.infer<typeof PersonalizedAnswerExplanationInputSchema>;

const PersonalizedAnswerExplanationOutputSchema = z.object({
  explanation: z.string().describe('A concise and helpful explanation for the correct answer.'),
});
export type PersonalizedAnswerExplanationOutput = z.infer<typeof PersonalizedAnswerExplanationOutputSchema>;

export async function personalizedAnswerExplanation(input: PersonalizedAnswerExplanationInput): Promise<PersonalizedAnswerExplanationOutput> {
  return personalizedAnswerExplanationFlow(input);
}

const personalizedAnswerExplanationPrompt = ai.definePrompt({
  name: 'personalizedAnswerExplanationPrompt',
  input: { schema: PersonalizedAnswerExplanationInputSchema },
  output: { schema: PersonalizedAnswerExplanationOutputSchema },
  prompt: `You are an expert quiz tutor providing concise and helpful explanations to a player.

The player was asked the following question:
Question: {{{question}}}

They provided the answer: "{{{userAnswer}}}"
The correct answer is: "{{{correctAnswer}}}"

Explain why the correct answer is indeed correct, and if the user's answer was incorrect, briefly touch upon why it might have been wrong. Keep the explanation to 2-3 sentences, focusing on clarity and learning.`,
});

const personalizedAnswerExplanationFlow = ai.defineFlow(
  {
    name: 'personalizedAnswerExplanationFlow',
    inputSchema: PersonalizedAnswerExplanationInputSchema,
    outputSchema: PersonalizedAnswerExplanationOutputSchema,
  },
  async (input) => {
    const { output } = await personalizedAnswerExplanationPrompt(input);
    return output!;
  }
);
