import "dotenv/config"
import { createClient } from "@supabase/supabase-js";

const client = createClient(process.env.SUPABASE_URL,process.env.SUPABASE_SECRET_KEY)
const db = client.from(process.env.SUPABASE_NAME)

export default db



