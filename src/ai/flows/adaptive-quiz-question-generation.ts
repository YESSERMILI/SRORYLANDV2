'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating adaptive quiz questions with multiple formats.
 * Supports: multiple-choice, word-scramble, and missing-letters.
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
    type: "word-scramble",
    question: "Unscramble this famous European capital city:",
    scrambled: "ASRIP",
    correctAnswer: "PARIS",
    category: "Geography"
  },
  {
    type: "missing-letters",
    question: "Complete the name of this famous scientist:",
    display: "AL_ERT EIN_TEIN",
    correctAnswer: "B S",
    category: "History"
  }
];

// Input Schema
const AdaptiveQuizQuestionGenerationInputSchema = z.object({
  topicsStruggled: z.array(z.string()).describe('Topics where the user has struggled recently.').default([]),
  difficultyLevel: z.enum(['easy', 'medium', 'hard', 'expert']).describe('The desired difficulty level.').default('medium'),
  previousQuestions: z.array(z.string()).describe('A list of previous questions asked.').default([]),
  mode: z.enum(['casual', 'tournament']).default('casual'),
});
export type AdaptiveQuizQuestionGenerationInput = z.infer<typeof AdaptiveQuizQuestionGenerationInputSchema>;

// Output Schema
const AdaptiveQuizQuestionGenerationOutputSchema = z.object({
  type: z.enum(['multiple-choice', 'word-scramble', 'missing-letters']).describe('The type of quiz question.'),
  question: z.string().describe('The generated quiz question or prompt.'),
  options: z.array(z.string()).optional().describe('Exactly four possible answer options for multiple-choice.'),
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
  prompt: `You are an elite quiz master. Generate a premium quiz question.
  
  Format options:
  1. multiple-choice: Question + 4 options.
  2. word-scramble: A prompt (e.g., "Unscramble this city") + the scrambled version + the correct answer.
  3. missing-letters: A word or phrase with 1-3 letters replaced by underscores + the missing letters as the correct answer.

  Difficulty: {{{difficultyLevel}}}
  Mode: {{{mode}}} (Tournament questions should be harder and more intellectual)
  
  Previous Questions (Avoid): {{#each previousQuestions}}- {{{this}}}{{/each}}

  Category should be general knowledge, art, science, or geography.`,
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