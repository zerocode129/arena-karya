import { supabase } from '@/lib/supabase';

export function getStudentIdCardUrl(path: string | null | undefined): string {
  if (!path) return '';

  const { data } = supabase.storage
    .from('student_id_cards')
    .getPublicUrl(path);
    
  return data.publicUrl;
}
