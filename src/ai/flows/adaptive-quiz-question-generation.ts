'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating adaptive quiz questions.
 * Includes a robust fallback mechanism for rate-limiting (429) errors.
 *
 * - adaptiveQuizQuestionGeneration - A function that handles the adaptive quiz question generation process.
 * - AdaptiveQuizQuestionGenerationInput - The input type for the adaptiveQuizQuestionGeneration function.
 * - AdaptiveQuizQuestionGenerationOutput - The return type for the adaptiveQuizQuestionGeneration function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FALLBACK_QUESTIONS: AdaptiveQuizQuestionGenerationOutput[] = [
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    correctAnswer: "Mars",
    category: "Science"
  },
  {
    question: "What is the capital city of France?",
    options: ["London", "Berlin", "Paris", "Madrid"],
    correctAnswer: "Paris",
    category: "Geography"
  },
  {
    question: "Who painted the Mona Lisa?",
    options: ["Vincent van Gogh", "Leonardo da Vinci", "Pablo Picasso", "Claude Monet"],
    correctAnswer: "Leonardo da Vinci",
    category: "Art"
  },
  {
    question: "Which of these elements is a liquid at room temperature?",
    options: ["Gold", "Mercury", "Iron", "Oxygen"],
    correctAnswer: "Mercury",
    category: "Science"
  }
];

// Input Schema
const AdaptiveQuizQuestionGenerationInputSchema = z.object({
  topicsStruggled: z.array(z.string()).describe('Topics where the user has struggled recently.').default([]),
  topicsExcelled: z.array(z.string()).describe('Topics where the user has excelled recently.').default([]),
  difficultyLevel: z.enum(['easy', 'medium', 'hard', 'expert']).describe('The desired difficulty level.').default('medium'),
  currentEventsKeywords: z.array(z.string()).describe('Keywords related to recent current events.').default([]),
  previousQuestions: z.array(z.string()).describe('A list of previous questions asked.').default([]),
});
export type AdaptiveQuizQuestionGenerationInput = z.infer<typeof AdaptiveQuizQuestionGenerationInputSchema>;

// Output Schema
const AdaptiveQuizQuestionGenerationOutputSchema = z.object({
  question: z.string().describe('The generated quiz question.'),
  options: z.array(z.string()).min(4).max(4).describe('Exactly four possible answer options.'),
  correctAnswer: z.string().describe('The correct answer among the options.'),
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
    // Return a random fallback question that hasn't been used yet
    const availableFallbacks = FALLBACK_QUESTIONS.filter(q => !input.previousQuestions.includes(q.question));
    const selection = availableFallbacks.length > 0 
      ? availableFallbacks[Math.floor(Math.random() * availableFallbacks.length)]
      : FALLBACK_QUESTIONS[Math.floor(Math.random() * FALLBACK_QUESTIONS.length)];
    return selection;
  }
}

// Define the prompt
const adaptiveQuizPrompt = ai.definePrompt({
  name: 'adaptiveQuizPrompt',
  input: {schema: AdaptiveQuizQuestionGenerationInputSchema},
  output: {schema: AdaptiveQuizQuestionGenerationOutputSchema},
  prompt: `You are an intelligent quiz master specializing in mobile gaming quizzes. Your goal is to generate a single multiple-choice quiz question with exactly four options, a correct answer, and a category.

Here's the player's profile:
- Desired Difficulty Level: {{{difficultyLevel}}}
- Topics where the player has struggled: {{#if topicsStruggled}}{{#each topicsStruggled}}- {{{this}}}{{/each}}{{else}}None{{/if}}
- Topics where the player has excelled: {{#if topicsExcelled}}{{#each topicsExcelled}}- {{{this}}}{{/each}}{{else}}None{{/if}}
- Recent Current Event Keywords: {{#if currentEventsKeywords}}{{#each currentEventsKeywords}}- {{{this}}}{{/each}}{{else}}None{{/if}}

Avoid generating any of these previous questions: {{#if previousQuestions}}{{#each previousQuestions}}- {{{this}}}{{/each}}{{else}}None{{/if}}

Please generate a question, four distinct options, the correct answer, and a suitable category.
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