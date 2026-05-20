import { createClient } from '@supabase/supabase-js';
import fs from 'fs';

const envFile = fs.readFileSync('.env.local', 'utf8');
const env = envFile.split('\n').reduce((acc, line) => {
  const [key, value] = line.split('=');
  if (key && value) {
    acc[key.trim()] = value.trim();
  }
  return acc;
}, {});

const supabaseUrl = env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

async function run() {
  const { data, error } = await supabase
    .from('entries')
    .select(`
      entry_id,
      competitions (
        competition_name,
        description,
        type,
        team_size_max,
        max_teams,
        max_participants,
        price,
        status,
        events (
          event_name,
          start_date,
          end_date,
          organizers (
            organization_name
          )
        ),
        stages (
          stage_name,
          status
        ),
        entries (
          entry_id
        )
      ),
      entry_payments (
        status
      )
    `);
  if (error) console.error(error);
  else console.log(JSON.stringify(data, null, 2));
}
run();
