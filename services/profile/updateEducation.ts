import { supabase } from '@/lib/supabase'

interface UpdateEducationPayload {
  school_name: string
  education_level: string
  major: string
  graduation_year: number
}

export async function updateEducation(
  educationId: string,
  payload: UpdateEducationPayload
) {
  const { data, error } = await supabase
    .from('participant_education')
    .update(payload)
    .eq('id', educationId)
    .select()
    .single()

  if (error) {
    throw error
  }

  return data
}