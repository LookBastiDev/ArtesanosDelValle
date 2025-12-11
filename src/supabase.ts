import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://zgmwfayqxzjzjrakeccp.supabase.co'
const supabaseKey = 'sb_publishable_oX2Ubt8RTmVJ_LvfGfoiaw_Z2C0oxlI'

export const supabase = createClient(supabaseUrl, supabaseKey)