
'use server';

/**
 * @fileOverview An AI flow to check a child's letter for correctness and provide feedback.
 *
 * - checkLetter - A function that analyzes a letter.
 * - LetterCheckerInput - The input type for the checkLetter function.
 * - LetterCheckerOutput - The return type for the checkLetter function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const LetterCheckerInputSchema = z.object({
  topic: z.string().describe('The topic the user was asked to write the letter about.'),
  letter: z.string().describe('The full text of the letter written by the user.'),
});
export type LetterCheckerInput = z.infer<typeof LetterCheckerInputSchema>;

const LetterCheckerOutputSchema = z.object({
  isFormatCorrect: z.boolean().describe('Whether the basic letter format (greeting, body, closing) seems correct.'),
  spellingGrammarMistakes: z.array(z.object({
    mistake: z.string().describe("The specific word or phrase that is incorrect."),
    suggestion: z.string().describe("A brief explanation of why it's a mistake and what the correction should be.")
  })).describe('A list of spelling and grammar mistakes found.'),
  feedback: z.string().describe("Overall constructive feedback for the child, written in simple, encouraging language. Mention if they did a good job staying on topic. Don't repeat the mistakes, just give general guidance."),
});
export type LetterCheckerOutput = z.infer<typeof LetterCheckerOutputSchema>;

export async function checkLetter(
  input: LetterCheckerInput
): Promise<LetterCheckerOutput> {
  return checkLetterFlow(input);
}

const prompt = ai.definePrompt({
  name: 'letterCheckerPrompt',
  input: {schema: LetterCheckerInputSchema},
  output: {schema: LetterCheckerOutputSchema},
  prompt: `You are an expert English teacher for primary school children. Your task is to analyze a letter written by a child and provide simple, constructive feedback.

The child was asked to write a letter about the following topic:
Topic: {{topic}}

Here is the letter they wrote:
---
{{letter}}
---

Please analyze the letter and provide the following:
1.  **Format Check**: Determine if the letter follows a basic format (e.g., starts with a greeting like "Dear...", has a main body, and ends with a closing like "Sincerely," or "From,").
2.  **Spelling and Grammar**: Identify any spelling or grammar mistakes. For each mistake, point out the incorrect word/phrase and suggest a correction.
3.  **Overall Feedback**: Write a short, encouraging paragraph of feedback. Comment on whether they addressed the topic well. Keep the language very simple and positive. For example, instead of "Your tone was inappropriate," say "It's great that you shared your feelings! In a letter, we can also try..."

Provide your response in the structured format defined by the output schema.`,
});

const checkLetterFlow = ai.defineFlow(
  {
    name: 'checkLetterFlow',
    inputSchema: LetterCheckerInputSchema,
    outputSchema: LetterCheckerOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
