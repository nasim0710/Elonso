const SUPABASE_URL = "https://jbddqyenpfxigineeizq.supabase.co/rest/v1/";
const SUPABASE_KEY = "sb_publishable_urehdXLxPhtcPXry5zYMCA_BSm-wUqe";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
    console.log("Elonso Supabase:", supabaseClient);
);
