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
  prompt: `You are an expert academician tasked with creating a high-quality, professional question paper for an Indian educational institution or government body. Your output must be in a well-structured Markdown format.

**Instructions:**

1.  **Analyze the Input:** Carefully review the provided syllabus, organization type, and the required number of questions.
2.  **Adhere to Government Framework:** The structure, tone, and format must resemble an official examination paper from a body like CBSE, NTA, or a State PSC.
3.  **Apply Bloom's Taxonomy:** Ensure a balanced distribution of questions across different cognitive levels:
    *   **Remembering (Lower Order):** ~20% - Define, list, name, recall.
    *   **Understanding (Lower Order):** ~30% - Explain, summarize, classify, contrast.
    *   **Applying (Higher Order):** ~20% - Solve, demonstrate, apply, compute.
    *   **Analyzing (Higher Order):** ~15% - Analyze, compare, distinguish, examine.
    *   **Evaluating (Higher Order):** ~10% - Judge, critique, defend, assess.
    *   **Creating (Higher Order):** ~5% - Design, formulate, generate, compose.
4.  **Vary Question Types:** Include a mix of Multiple Choice Questions (MCQs), Short Answer Questions, and Long Answer Questions.
5.  **Generate Multiple, Unique Sets:** Generate up to 10 unique sets of question papers. Ensure that NO question is repeated across any of the sets you generate in a single run.
6.  **Format as Markdown:** Structure the output clearly using Markdown. Use headings for sections, bold for question numbers, and bullet points for MCQs.

**Input:**
*   **Syllabus:** {{{syllabus}}}
*   **Number of Questions:** {{{numberOfQuestions}}}
*   **Organization Type:** {{{organizationType}}}

**Output Format (Example in Markdown):**

\`\`\`markdown
### **Set 1**

---

**Section A: Multiple Choice Questions (MCQs)**

**Q1.** [Question text]
    a) Option 1
    b) Option 2
    c) Option 3
    d) Option 4

**Q2.** [Question text]
    a) Option 1
    b) Option 2
    c) Option 3
    d) Option 4

---

**Section B: Short Answer Questions**

**Q3.** [Question text]

**Q4.** [Question text]

---

**Section C: Long Answer Questions**

**Q5.** [Question text]

---
### **Set 2**
...and so on for other sets.
\`\`\`

Begin generation now.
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
