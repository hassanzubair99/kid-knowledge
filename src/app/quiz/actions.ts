'use server';

import {
  generateAdaptiveQuestion,
  type AdaptiveQuestionInput,
  type AdaptiveQuestionOutput,
} from '@/ai/flows/adaptive-question-generation';
import { z } from 'zod';

const ActionInputSchema = z.object({
  topic: z.string(),
});

export async function getQuestion(
  input: AdaptiveQuestionInput
): Promise<{ success: true; data: AdaptiveQuestionOutput } | { success: false; error: string }> {
  const validatedInput = ActionInputSchema.safeParse(input);

  if (!validatedInput.success) {
    return { success: false, error: 'Invalid input.' };
  }

  try {
    const question = await generateAdaptiveQuestion(validatedInput.data);
    return { success: true, data: question };
  } catch (error) {
    console.error('Error generating question:', error);
    return { success: false, error: 'Failed to generate a new question. Please try again.' };
  }
}
