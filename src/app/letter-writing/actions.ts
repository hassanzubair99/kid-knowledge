
'use server';

import {
  checkLetter as checkLetterFlow,
  type LetterCheckerInput,
  type LetterCheckerOutput,
} from '@/ai/flows/letter-checker';
import { z } from 'zod';

const ActionInputSchema = z.object({
  topic: z.string().min(1, 'Topic is required.'),
  letter: z.string().min(10, 'Letter content is too short.'),
});

export async function checkLetter(
  input: LetterCheckerInput
): Promise<{ success: true; data: LetterCheckerOutput } | { success: false; error: string }> {
  const validatedInput = ActionInputSchema.safeParse(input);

  if (!validatedInput.success) {
    const errors = validatedInput.error.errors.map(e => e.message).join(', ');
    return { success: false, error: errors };
  }

  try {
    const feedback = await checkLetterFlow(validatedInput.data);
    return { success: true, data: feedback };
  } catch (error) {
    console.error('Error checking letter:', error);
    return { success: false, error: 'Failed to get feedback from AI. Please try again.' };
  }
}

export type { LetterCheckerOutput };
