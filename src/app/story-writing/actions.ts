
'use server';

import {
  checkStory as checkStoryFlow,
  type StoryCheckerInput,
  type StoryCheckerOutput,
} from '@/ai/flows/story-checker';
import { z } from 'zod';

const ActionInputSchema = z.object({
  topic: z.string().min(1, 'Topic is required.'),
  story: z.string().min(10, 'Story content is too short.'),
});

export async function checkStory(
  input: StoryCheckerInput
): Promise<{ success: true; data: StoryCheckerOutput } | { success: false; error: string }> {
  const validatedInput = ActionInputSchema.safeParse(input);

  if (!validatedInput.success) {
    const errors = validatedInput.error.errors.map(e => e.message).join(', ');
    return { success: false, error: errors };
  }

  try {
    const feedback = await checkStoryFlow(validatedInput.data);
    return { success: true, data: feedback };
  } catch (error) {
    console.error('Error checking story:', error);
    return { success: false, error: 'Failed to get feedback from AI. Please try again.' };
  }
}

export type { StoryCheckerOutput };
