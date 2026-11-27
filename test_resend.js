require('dotenv').config({path: '.env.local'});
const { createClient } = require('@supabase/supabase-js');
const supabaseAdmin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);

async function test() {
    const email = "test@example.com";
    const { data, error } = await supabaseAdmin.auth.admin.generateLink({
        type: "signup",
        email: email,
        password: "dummy_password123"
    });
    console.log("With password:", error ? error.message : "Success");
    
    const { data: d2, error: e2 } = await supabaseAdmin.auth.admin.generateLink({
        type: "magiclink",
        email: email
    });
    console.log("Magiclink:", e2 ? e2.message : "Success");
}
test();
