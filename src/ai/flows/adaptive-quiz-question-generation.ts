'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating diverse quiz questions.
 * Supports: multiple-choice, word-scramble, missing-letters, true-false, odd-one-out, emoji-clue, and fact-check.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FALLBACK_QUESTIONS: AdaptiveQuizQuestionGenerationOutput[] = [
  {
    type: "multiple-choice",
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    correctAnswer: "Mars",
    category: "Science"
  },
  {
    type: "true-false",
    question: "The Great Wall of China is visible from space with the naked eye.",
    options: ["True", "False"],
    correctAnswer: "False",
    category: "History"
  }
];

// Input Schema
const AdaptiveQuizQuestionGenerationInputSchema = z.object({
  difficultyLevel: z.enum(['easy', 'medium', 'hard']).default('medium'),
  previousQuestions: z.array(z.string()).default([]),
  mode: z.enum(['casual', 'tournament', 'ranked', 'duel']).default('casual'),
});
export type AdaptiveQuizQuestionGenerationInput = z.infer<typeof AdaptiveQuizQuestionGenerationInputSchema>;

// Output Schema
const AdaptiveQuizQuestionGenerationOutputSchema = z.object({
  type: z.enum(['multiple-choice', 'word-scramble', 'missing-letters', 'true-false', 'odd-one-out', 'emoji-clue', 'fact-check']).describe('The type of quiz question.'),
  question: z.string().describe('The generated quiz question or prompt.'),
  options: z.array(z.string()).optional().describe('Answer options if applicable.'),
  scrambled: z.string().optional().describe('Scrambled string for word-scramble.'),
  display: z.string().optional().describe('Display string with blanks for missing-letters.'),
  correctAnswer: z.string().describe('The correct answer.'),
  category: z.string().describe('The category of the question.'),
});
export type AdaptiveQuizQuestionGenerationOutput = z.infer<typeof AdaptiveQuizQuestionGenerationOutputSchema>;

// Wrapper function to call the flow
export async function adaptiveQuizQuestionGeneration(
  input: AdaptiveQuizQuestionGenerationInput
): Promise<AdaptiveQuizQuestionGenerationOutput> {
  try {
    return await adaptiveQuizQuestionGenerationFlow(input);
  } catch (error: any) {
    console.error("AI Generation failed:", error.message);
    return FALLBACK_QUESTIONS[0];
  }
}

const adaptiveQuizPrompt = ai.definePrompt({
  name: 'adaptiveQuizPrompt',
  input: {schema: AdaptiveQuizQuestionGenerationInputSchema},
  output: {schema: AdaptiveQuizQuestionGenerationOutputSchema},
  prompt: `You are a friendly quiz master. Create an engaging and easy-to-understand question.
  
  Format options:
  1. multiple-choice: Question with 4 options.
  2. word-scramble: A common word scrambled (set scrambled field).
  3. missing-letters: A word with 1-3 letters missing (set display field like 'P_R_S').
  4. true-false: A statement with options ["True", "False"].
  5. odd-one-out: 4 items where 1 doesn't belong.
  6. emoji-clue: Use 2-4 emojis to represent a movie, place, or thing.
  7. fact-check: A "Fact or Fiction" style statement. Options: ["Fact", "Fiction"].

  Difficulty: {{{difficultyLevel}}}
  Avoid: {{#each previousQuestions}}- {{{this}}}{{/each}}

  Make categories fun like Animals, Movies, Food, Geography, or Everyday Life.`,
});

const adaptiveQuizQuestionGenerationFlow = ai.defineFlow(
  {
    name: 'adaptiveQuizQuestionGenerationFlow',
    inputSchema: AdaptiveQuizQuestionGenerationInputSchema,
    outputSchema: AdaptiveQuizQuestionGenerationOutputSchema,
  },
  async (input) => {
    const {output} = await adaptiveQuizPrompt(input);
    if (!output) throw new Error('Failed to generate question.');
    return output;
  }
);