import "dotenv/config"
import { createClient, } from "@supabase/supabase-js";

const client = createClient(process.env.SUPABASE_URL,process.env.SUPABASE_SECRET_KEY)
const db = client.from(process.env.SUPABASE_NAME)

// const {data, error} = await db.insert({}).select()

// console.log(data[0].id)

