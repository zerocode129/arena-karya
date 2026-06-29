const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');

const envFile = fs.readFileSync('.env.local', 'utf8');
const supabaseUrl = envFile.match(/NEXT_PUBLIC_SUPABASE_URL=(.*)/)[1];
const supabaseKey = envFile.match(/SUPABASE_SERVICE_ROLE_KEY=(.*)/)[1];

const supabase = createClient(supabaseUrl, supabaseKey);

async function check() {
  const { data, error } = await supabase.rpc('get_table_columns', { table_name: 'package_payments' });
  if (error) {
    // try direct query to information_schema if rpc doesn't exist
    const { data: cols, error: err } = await supabase
      .from('package_payments')
      .select('*')
      .limit(1);
    console.log(cols, err);
  } else {
    console.log(data);
  }
}
check();
