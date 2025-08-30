import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database types for our polling app
export interface Poll {
  id: string
  title: string
  description?: string
  options: PollOption[]
  created_by: string
  created_at: string
  expires_at?: string
  is_active: boolean
}

export interface PollOption {
  id: string
  poll_id: string
  text: string
  votes: number
}

export interface Vote {
  id: string
  poll_id: string
  option_id: string
  user_id: string
  created_at: string
}

export interface User {
  id: string
  email: string
  full_name?: string
  avatar_url?: string
  created_at: string
}
