import { createClient } from
  "@supabase/supabase-js";

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL;
const supabasekey =
  import.meta.env.VITE_SUPABASE_PUBLISHED_KEY;

export const supabase =
  creatClient(supabaseUrl, supabasekey);
