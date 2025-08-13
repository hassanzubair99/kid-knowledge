
'use server';

/**
 * @fileOverview AI flow to generate math word problems for children.
 *
 * - generateMathWordProblem - A function that generates a math word problem.
 * - MathWordProblemOutput - The return type for the generateMathWordProblem function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';

// No input schema is needed as we want a random problem.

const MathWordProblemOutputSchema = z.object({
  problem: z.string().describe('A math word problem appropriate for a primary school child. The problem should be creative and engaging.'),
  answer: z.number().describe('The numerical answer to the word problem.'),
});
export type MathWordProblemOutput = z.infer<typeof MathWordProblemOutputSchema>;

export async function generateMathWordProblem(): Promise<MathWordProblemOutput> {
  return mathWordProblemFlow();
}

const prompt = ai.definePrompt({
  name: 'mathWordProblemPrompt',
  output: {schema: MathWordProblemOutputSchema},
  prompt: `You are an expert in creating fun and educational math word problems for primary school children.

  Generate a unique and creative math word problem that is easy for a child to understand and solve. The problem should involve simple arithmetic (addition, subtraction, multiplication, or division).

  Ensure the problem is a "word problem" and not just a simple equation.
  
  Provide the problem and the final numerical answer.
  
  Generate one of at least 100 random variations of the problem to ensure variety.
  
  Example:
  Problem: "Sara has 3 bags of apples. Each bag contains 5 apples. How many apples does Sara have in total?"
  Answer: 15
  `,
});

const mathWordProblemFlow = ai.defineFlow(
  {
    name: 'mathWordProblemFlow',
    outputSchema: MathWordProblemOutputSchema,
  },
  async () => {
    const {output} = await prompt();
    return output!;
  }
);
