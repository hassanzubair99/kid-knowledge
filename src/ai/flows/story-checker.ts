
'use server';

/**
 * @fileOverview An AI flow to check a child's story for correctness and provide feedback.
 *
 * - checkStory - A function that analyzes a story.
 * - StoryCheckerInput - The input type for the checkStory function.
 * - StoryCheckerOutput - The return type for the checkStory function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const StoryCheckerInputSchema = z.object({
  topic: z.string().describe('The topic the user was asked to write the story about.'),
  story: z.string().describe('The full text of the story written by the user.'),
});
export type StoryCheckerInput = z.infer<typeof StoryCheckerInputSchema>;

const StoryCheckerOutputSchema = z.object({
  spellingMistakes: z.array(z.object({
    mistake: z.string().describe("The specific word or phrase that is misspelled."),
    suggestion: z.string().describe("The correct spelling for the word.")
  })).describe('A list of spelling mistakes found.'),
  feedback: z.string().describe("Overall constructive feedback for the child, written in simple, encouraging language. Mention if they did a good job staying on topic and being creative. Don't repeat the mistakes, just give general guidance."),
});
export type StoryCheckerOutput = z.infer<typeof StoryCheckerOutputSchema>;

export async function checkStory(
  input: StoryCheckerInput
): Promise<StoryCheckerOutput> {
  return checkStoryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'storyCheckerPrompt',
  input: {schema: StoryCheckerInputSchema},
  output: {schema: StoryCheckerOutputSchema},
  prompt: `You are an expert English teacher for primary school children. Your task is to analyze a story written by a child and provide simple, constructive feedback.

The child was asked to write a story about the following topic:
Topic: {{topic}}

Here is the story they wrote:
---
{{story}}
---

Please analyze the story and provide the following:
1.  **Spelling Check**: Identify any spelling mistakes. For each mistake, point out the incorrect word and provide the correct spelling.
2.  **Overall Feedback**: Write a short, encouraging paragraph of feedback. Comment on their creativity and whether they addressed the topic well. Keep the language very simple and positive. For example, instead of "Your plot was underdeveloped," say "That's a very exciting start! What could happen next?"

Provide your response in the structured format defined by the output schema.`,
});

const checkStoryFlow = ai.defineFlow(
  {
    name: 'checkStoryFlow',
    inputSchema: StoryCheckerInputSchema,
    outputSchema: StoryCheckerOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
