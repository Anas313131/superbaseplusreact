import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://pvbkxkdyjcljedobufky.supabase.co"
const supabaseKey = "sb_publishable_Ux-OYWVtflSdAM9uJIEm7w_L81gRh9V"

export const supabase = createClient(supabaseUrl, supabaseKey)
