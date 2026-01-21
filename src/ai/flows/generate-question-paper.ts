'use server';

/**
 * @fileOverview AI flow for generating question papers based on syllabus and number of questions.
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

// This prompt is no longer used by the flow.
const questionPaperPrompt = ai.definePrompt({
  name: 'questionPaperPrompt',
  input: {schema: GenerateQuestionPaperInputSchema},
  output: {schema: GenerateQuestionPaperOutputSchema},
  prompt: `Generate a question paper based on the provided syllabus and number of questions.`,
});

// The flow is redefined to return a static response, completely removing the AI generation "algorithm".
const generateQuestionPaperFlow = ai.defineFlow(
  {
    name: 'generateQuestionPaperFlow',
    inputSchema: GenerateQuestionPaperInputSchema,
    outputSchema: GenerateQuestionPaperOutputSchema,
  },
  async input => {
    const staticPaper = `
# Sample Question Paper (Algorithm Removed)

This is a static question paper. The AI generation algorithm has been removed as requested.

- **Organization Type:** ${input.organizationType}
- **Number of Questions:** ${input.numberOfQuestions}

---

### Sample Questions

1.  What is the primary topic of the syllabus?
2.  Define the second key term from the notes.
3.  Explain the main concept from the third paragraph of the syllabus.

`;
    return { questionPaper: staticPaper };
  }
);
