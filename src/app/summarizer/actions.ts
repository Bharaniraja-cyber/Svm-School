"use server";
import { summarizeCourseMaterial } from '@/ai/flows/summarize-course-material';
import { z } from 'zod';

const SummarizeSchema = z.object({
    courseMaterial: z.string().min(1, 'Course material cannot be empty.'),
    knowledgeBaseContext: z.string().min(1, 'Knowledge base context cannot be empty.'),
});

export async function handleSummarize(prevState: any, formData: FormData) {
  const validatedFields = SummarizeSchema.safeParse({
    courseMaterial: formData.get('courseMaterial'),
    knowledgeBaseContext: formData.get('knowledgeBaseContext'),
  });

  if (!validatedFields.success) {
    return {
        error: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const result = await summarizeCourseMaterial({
      courseMaterial: validatedFields.data.courseMaterial,
      knowledgeBaseContext: validatedFields.data.knowledgeBaseContext,
    });
    return result;
  } catch (error) {
    console.error('Error during summarization:', error);
    return {
      error: 'An unexpected error occurred. Please try again later.',
    };
  }
}
