
'use server';

import {
  generateMathWordProblem as generateMathWordProblemFlow,
  type MathWordProblemOutput,
} from '@/ai/flows/math-word-problem';

export async function getWordProblem(): Promise<{ success: true; data: MathWordProblemOutput } | { success: false; error: string }> {
  try {
    const problem = await generateMathWordProblemFlow();
    return { success: true, data: problem };
  } catch (error) {
    console.error('Error generating word problem:', error);
    return { success: false, error: 'Failed to generate a new word problem. Please try again.' };
  }
}
