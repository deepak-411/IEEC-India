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

const questionPaperPrompt = ai.definePrompt({
  name: 'questionPaperPrompt',
  input: {schema: GenerateQuestionPaperInputSchema},
  output: {schema: GenerateQuestionPaperOutputSchema},
  prompt: `Generate a question paper in markdown format based on the following details.

- **Syllabus:** {{{syllabus}}}
- **Number of Questions:** {{{numberOfQuestions}}}
- **Organization Type:** {{{organizationType}}}

The paper should be well-structured and appropriate for the organization type.
`,
});

const generateQuestionPaperFlow = ai.defineFlow(
  {
    name: 'generateQuestionPaperFlow',
    inputSchema: GenerateQuestionPaperInputSchema,
    outputSchema: GenerateQuestionPaperOutputSchema,
  },
  async input => {
    const {output} = await questionPaperPrompt(input);
    return output!;
  }
);
