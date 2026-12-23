'use server';

import { SubmitResponseSchema } from "@/app/schemas/auth";

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';

export async function submitResponseAction(formData: FormData) {
  const supabase = await createClient();

  const rawData = {
    survey_id: formData.get('survey_id') as string,
    respondent_email: formData.get('respondent_email') as string | null,
    answers: JSON.parse(formData.get('answers') as string || '{}'),
  };

  const validation = SubmitResponseSchema.safeParse(rawData);
  if (!validation.success) {
    return { error: 'Invalid submission', issues: validation.error.issues };
  }

  const { error } = await supabase.rpc(
    'submit_survey_response',
    {
      p_survey_id: rawData.survey_id,
      p_answers: rawData.answers,
      p_respondent_email: rawData.respondent_email,
    }
  )

  if (error) {
    const message = error.message.includes('Monthly response limit')
      ? 'This survey has reached its monthly response limit.'
      : error.message.includes('Survey not available')
        ? 'Survey not available'
        : 'Could not submit your response.';
    return { error: message };
  }

  revalidatePath(`/survey/${rawData.survey_id}`);
  return { success: true };
}