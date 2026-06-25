import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

async function test() {
  const { data: payments } = await supabase.from('package_payments').select('payment_id, profile_id');
  console.log('Payments:', payments);
  
  if (payments) {
    for (const p of payments) {
      if (p.profile_id) {
        const { data: profile } = await supabase.from('public_profiles').select('id, username').eq('id', p.profile_id).single();
        console.log(`Payment ${p.payment_id} -> Profile ${p.profile_id} -> Username:`, profile?.username);
      }
    }
  }
}

test();
