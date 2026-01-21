'use server';

/**
 * @fileOverview A flow for generating question papers.
 *
 * - generateQuestionPaper - Generates a question paper based on the provided input.
 * - GenerateQuestionPaperInput - Input type for the generateQuestionPaper function.
 * - GenerateQuestionPaperOutput - Output type for the generateQuestionPaper function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateQuestionPaperInputSchema = z.object({
  syllabus: z.string().describe('The syllabus content to generate questions from.'),
  numberOfQuestions: z.number().describe('The desired number of questions in the question paper.'),
  organizationType: z
    .string()
    .describe(
      'The type of organization requesting the question paper (e.g., school, college, university, government body).'
    ),
});
export type GenerateQuestionPaperInput = z.infer<typeof GenerateQuestionPaperInputSchema>;

const GenerateQuestionPaperOutputSchema = z.object({
  questionPaper: z.string().describe('The generated question paper in a structured markdown format.'),
});
export type GenerateQuestionPaperOutput = z.infer<typeof GenerateQuestionPaperOutputSchema>;

export async function generateQuestionPaper(
  input: GenerateQuestionPaperInput
): Promise<GenerateQuestionPaperOutput> {
  return generateQuestionPaperFlow(input);
}

const generateQuestionPaperFlow = ai.defineFlow(
  {
    name: 'generateQuestionPaperFlow',
    inputSchema: GenerateQuestionPaperInputSchema,
    outputSchema: GenerateQuestionPaperOutputSchema,
  },
  async input => {
    const staticPaper = `
# Sample Question Paper

This is a static placeholder question paper. The AI generation feature has been disabled.

- **Organization Type:** ${input.organizationType}
- **Number of Questions:** ${input.numberOfQuestions}

---

### Sample Questions

1.  Sample Question One
2.  Sample Question Two
3.  Sample Question Three
`;
    return { questionPaper: staticPaper };
  }
);
