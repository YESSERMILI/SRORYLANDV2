'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating adaptive quiz questions with multiple formats.
 * Supports: multiple-choice, word-scramble, missing-letters, true-false, and odd-one-out.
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
  },
  {
    type: "odd-one-out",
    question: "Which of these is not a primary color?",
    options: ["Red", "Blue", "Green", "Yellow"],
    correctAnswer: "Green",
    category: "Art"
  }
];

// Input Schema
const AdaptiveQuizQuestionGenerationInputSchema = z.object({
  topicsStruggled: z.array(z.string()).describe('Topics where the user has struggled recently.').default([]),
  difficultyLevel: z.enum(['easy', 'medium', 'hard', 'expert']).describe('The desired difficulty level.').default('medium'),
  previousQuestions: z.array(z.string()).describe('A list of previous questions asked.').default([]),
  mode: z.enum(['casual', 'tournament', 'ranked', 'duel']).default('casual'),
});
export type AdaptiveQuizQuestionGenerationInput = z.infer<typeof AdaptiveQuizQuestionGenerationInputSchema>;

// Output Schema
const AdaptiveQuizQuestionGenerationOutputSchema = z.object({
  type: z.enum(['multiple-choice', 'word-scramble', 'missing-letters', 'true-false', 'odd-one-out']).describe('The type of quiz question.'),
  question: z.string().describe('The generated quiz question or prompt.'),
  options: z.array(z.string()).optional().describe('Answer options (exactly 4 for multiple-choice and odd-one-out, exactly 2 for true-false).'),
  scrambled: z.string().optional().describe('Scrambled string for word-scramble.'),
  display: z.string().optional().describe('Display string with underscores for missing-letters.'),
  correctAnswer: z.string().describe('The correct full answer.'),
  category: z.string().describe('The category of the generated question.'),
});
export type AdaptiveQuizQuestionGenerationOutput = z.infer<typeof AdaptiveQuizQuestionGenerationOutputSchema>;

// Wrapper function to call the flow
export async function adaptiveQuizQuestionGeneration(
  input: AdaptiveQuizQuestionGenerationInput
): Promise<AdaptiveQuizQuestionGenerationOutput> {
  try {
    return await adaptiveQuizQuestionGenerationFlow(input);
  } catch (error: any) {
    console.error("AI Generation failed, using fallback:", error.message);
    const availableFallbacks = FALLBACK_QUESTIONS.filter(q => !input.previousQuestions.includes(q.question));
    return availableFallbacks.length > 0 
      ? availableFallbacks[Math.floor(Math.random() * availableFallbacks.length)]
      : FALLBACK_QUESTIONS[0];
  }
}

// Define the prompt
const adaptiveQuizPrompt = ai.definePrompt({
  name: 'adaptiveQuizPrompt',
  input: {schema: AdaptiveQuizQuestionGenerationInputSchema},
  output: {schema: AdaptiveQuizQuestionGenerationOutputSchema},
  prompt: `You are an expert quiz master. Generate a high-quality quiz question for a general audience.
  
  Format options:
  1. multiple-choice: A question with exactly 4 distinct options.
  2. word-scramble: A prompt like "Unscramble this famous city" + a scrambled version + the correct answer.
  3. missing-letters: A well-known word or short phrase with 2-4 letters replaced by underscores (e.g., "P_R_S") + the full correct word.
  4. true-false: A statement that is either True or False. Options must be ["True", "False"].
  5. odd-one-out: A question asking which item doesn't belong among 4 options, with an explanation.

  Difficulty: {{{difficultyLevel}}}
  Mode: {{{mode}}}
  
  Previous Questions (Avoid): {{#each previousQuestions}}- {{{this}}}{{/each}}

  Use categories like Movies, Geography, Food, History, Science, or Pop Culture. Keep it fun and accessible!`,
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
    if (!output) throw new Error('Failed to generate quiz question.');
    return output;
  }
);
