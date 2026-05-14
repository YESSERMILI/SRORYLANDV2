'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating adaptive quiz questions.
 * The flow takes into account a player's historical performance, desired difficulty,
 * and current events to generate relevant and challenging questions.
 *
 * - adaptiveQuizQuestionGeneration - A function that handles the adaptive quiz question generation process.
 * - AdaptiveQuizQuestionGenerationInput - The input type for the adaptiveQuizQuestionGeneration function.
 * - AdaptiveQuizQuestionGenerationOutput - The return type for the adaptiveQuizQuestionGeneration function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input Schema
const AdaptiveQuizQuestionGenerationInputSchema = z.object({
  topicsStruggled: z.array(z.string()).describe('Topics where the user has struggled recently, to potentially focus on for more challenging questions.').default([]),
  topicsExcelled: z.array(z.string()).describe('Topics where the user has excelled recently, to potentially use for harder questions or mix with other topics.').default([]),
  difficultyLevel: z.enum(['easy', 'medium', 'hard', 'expert']).describe('The desired difficulty level for the generated question.').default('medium'),
  currentEventsKeywords: z.array(z.string()).describe('Keywords related to recent current events to potentially integrate into questions for relevance.').default([]),
  previousQuestions: z.array(z.string()).describe('A list of previous questions asked to avoid repetition.').default([]),
});
export type AdaptiveQuizQuestionGenerationInput = z.infer<typeof AdaptiveQuizQuestionGenerationInputSchema>;

// Output Schema
const AdaptiveQuizQuestionGenerationOutputSchema = z.object({
  question: z.string().describe('The generated quiz question.'),
  options: z.array(z.string()).min(4).max(4).describe('Exactly four possible answer options for the question.'),
  correctAnswer: z.string().describe('The correct answer among the options.'),
  category: z.string().describe('The category of the generated question (e.g., "History", "Science", "Current Events", "Technology").'),
});
export type AdaptiveQuizQuestionGenerationOutput = z.infer<typeof AdaptiveQuizQuestionGenerationOutputSchema>;

// Wrapper function to call the flow
export async function adaptiveQuizQuestionGeneration(
  input: AdaptiveQuizQuestionGenerationInput
): Promise<AdaptiveQuizQuestionGenerationOutput> {
  return adaptiveQuizQuestionGenerationFlow(input);
}

// Define the prompt
const adaptiveQuizPrompt = ai.definePrompt({
  name: 'adaptiveQuizPrompt',
  input: {schema: AdaptiveQuizQuestionGenerationInputSchema},
  output: {schema: AdaptiveQuizQuestionGenerationOutputSchema},
  prompt: `You are an intelligent quiz master specializing in mobile gaming quizzes. Your goal is to generate a single multiple-choice quiz question with exactly four options, a correct answer, and a category.

The quiz should adapt to the player's performance and current events to keep it engaging and challenging.

Here's the player's profile:
- Desired Difficulty Level: {{{difficultyLevel}}}
- Topics where the player has struggled: {{#if topicsStruggled}}{{#each topicsStruggled}}
  - {{{this}}}{{/each}}{{else}}None{{/if}}
- Topics where the player has excelled: {{#if topicsExcelled}}{{#each topicsExcelled}}
  - {{{this}}}{{/each}}{{else}}None{{/if}}
- Recent Current Event Keywords: {{#if currentEventsKeywords}}{{#each currentEventsKeywords}}
  - {{{this}}}{{/each}}{{else}}None{{/if}}

Avoid generating any of these previous questions: {{#if previousQuestions}}{{#each previousQuestions}}
  - {{{this}}}{{/each}}{{else}}None{{/if}}

Please generate a question, four distinct options, the correct answer, and a suitable category.
The question should be challenging but fair for the specified difficulty level.
If current event keywords are provided, try to integrate them naturally into a question, especially if they align with topics where the user struggles or excels.
Consider mixing topics where the user excelled with new challenging aspects to maintain engagement.
If the user struggled with a topic, you can generate a slightly easier question on that topic or a harder one depending on the 'difficultyLevel'.

Ensure the output is a JSON object matching the AdaptiveQuizQuestionGenerationOutputSchema.`,
});

// Define the Genkit Flow
const adaptiveQuizQuestionGenerationFlow = ai.defineFlow(
  {
    name: 'adaptiveQuizQuestionGenerationFlow',
    inputSchema: AdaptiveQuizQuestionGenerationInputSchema,
    outputSchema: AdaptiveQuizQuestionGenerationOutputSchema,
  },
  async (input) => {
    const {output} = await adaptiveQuizPrompt(input);
    if (!output) {
      throw new Error('Failed to generate quiz question.');
    }
    return output;
  }
);
