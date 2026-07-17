const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

async function main() {
  const { data, error } = await supabase.from('submissions').select('submission_id, file_url, title').eq('entry_id', 31).eq('stage_id', 93).order('submission_id', {ascending: false});
  console.log("DB Submissions:", data);
  if (error) console.error(error);
  
  if (data && data.length > 0) {
    const { data: evals } = await supabase.from('evaluations').select('*').in('submission_id', data.map(d => d.submission_id));
    console.log("Evaluations:", evals);
  }
}
main();
