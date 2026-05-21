const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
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
