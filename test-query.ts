import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

async function test() {
  const { data, error } = await supabase
    .from('entries')
    .select(`
      entry_id,
      competitions (
        competition_name,
        type,
        status,
        events (
          event_name,
          location,
          start_date,
          end_date,
          organizers (
            organization_name
          )
        )
      ),
      awards (
        award_categories (
          category_name
        )
      ),
      entry_members (
        participants (
          profiles (
            profile_image
          )
        )
      )
    `)
    .in('entry_id', [1, 2]);

  console.log('Error:', error);
  console.log('Data:', JSON.stringify(data, null, 2));
}

test();
