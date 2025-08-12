'use server';

/**
 * @fileOverview Adaptive question generation for math quizzes.
 *
 * - generateAdaptiveQuestion - A function that generates math questions tailored to the child's skill level.
 * - AdaptiveQuestionInput - The input type for the generateAdaptiveQuestion function.
 * - AdaptiveQuestionOutput - The return type for the generateAdaptiveQuestion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdaptiveQuestionInputSchema = z.object({
  gradeLevel: z.number().describe('The grade level of the child.'),
  topic: z.string().describe('The math topic for the question.'),
  difficulty: z
    .enum(['easy', 'medium', 'hard'])
    .describe('The difficulty level of the question.'),
});
export type AdaptiveQuestionInput = z.infer<typeof AdaptiveQuestionInputSchema>;

const AdaptiveQuestionOutputSchema = z.object({
  question: z.string().describe('The math question.'),
  answer: z.number().describe('The answer to the math question.'),
  options: z.array(z.number()).describe('Multiple choice options for the question.'),
});
export type AdaptiveQuestionOutput = z.infer<typeof AdaptiveQuestionOutputSchema>;

export async function generateAdaptiveQuestion(
  input: AdaptiveQuestionInput
): Promise<AdaptiveQuestionOutput> {
  return adaptiveQuestionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'adaptiveQuestionPrompt',
  input: {schema: AdaptiveQuestionInputSchema},
  output: {schema: AdaptiveQuestionOutputSchema},
  prompt: `You are a math question generator for children.

  Generate a math question for a child in grade {{gradeLevel}} on the topic of {{topic}} with {{difficulty}} difficulty.

  The question should be formatted as a string.
  The answer should be a number.
  Generate 4 multiple choice options, one of which is the correct answer.  The options should be an array of numbers.

  Make sure the question, answer, and options are appropriate for the grade level and difficulty.

  The question should be challenging but not overwhelming.
  `,
});

const adaptiveQuestionFlow = ai.defineFlow(
  {
    name: 'adaptiveQuestionFlow',
    inputSchema: AdaptiveQuestionInputSchema,
    outputSchema: AdaptiveQuestionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

