import { createClient } from '@supabase/supabase-js'
import * as dotenv from 'dotenv'

dotenv.config({ path: '.env.local' })
const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!)

async function run() {
  const { data, error } = await supabase.from('award_categories').select('*')
  console.log('Categories:', data)
  
  const { data: awards } = await supabase.from('awards').select('*')
  console.log('Awards:', awards)
}
run()
