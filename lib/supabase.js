import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

console.log('URL:', supabaseUrl)
console.log('KEY largo:', supabaseAnonKey?.length)
console.log('KEY empieza con:', supabaseAnonKey?.slice(0, 15))

