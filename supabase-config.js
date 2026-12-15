
const SUPABASE_URL =
  "https://bkdglbevmenikgfgfqtu.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
  "sb_publishable_pQuCIYm3LuorSiRHv2Nepg_wOGGdVdu";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);
