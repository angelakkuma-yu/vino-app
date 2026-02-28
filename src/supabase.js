import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://chttsyjpawrnisoecdvo.supabase.co'
const supabaseKey = 'sb_publishable_D7XtcakPJoLy6MVmtUPcjg_IkBmJK5x'

export const supabase = createClient(supabaseUrl, supabaseKey)