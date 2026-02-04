'use server';

/**
 * @fileOverview An AI chatbot tutor for providing instant study help.
 *
 * - aiChatbotTutor - A function that handles the chatbot tutoring process.
 * - AIChatbotTutorInput - The input type for the aiChatbotTutor function.
 * - AIChatbotTutorOutput - The return type for the aiChatbotTutor function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIChatbotTutorInputSchema = z.object({
  question: z.string().describe('The student\'s question for study help.'),
});
export type AIChatbotTutorInput = z.infer<typeof AIChatbotTutorInputSchema>;

const AIChatbotTutorOutputSchema = z.object({
  answer: z.string().describe('The AI chatbot\'s answer and explanation.'),
});
export type AIChatbotTutorOutput = z.infer<typeof AIChatbotTutorOutputSchema>;

export async function aiChatbotTutor(input: AIChatbotTutorInput): Promise<AIChatbotTutorOutput> {
  return aiChatbotTutorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiChatbotTutorPrompt',
  input: {schema: AIChatbotTutorInputSchema},
  output: {schema: AIChatbotTutorOutputSchema},
  prompt: `You are an AI chatbot tutor designed to help students understand concepts better.

  Answer the following question clearly and concisely, providing explanations where necessary.

  Question: {{{question}}}`,
});

const aiChatbotTutorFlow = ai.defineFlow(
  {
    name: 'aiChatbotTutorFlow',
    inputSchema: AIChatbotTutorInputSchema,
    outputSchema: AIChatbotTutorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
