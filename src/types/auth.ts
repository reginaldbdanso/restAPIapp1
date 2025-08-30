import { User as SupabaseUser } from '@supabase/supabase-js'

export interface User {
  id: string
  email: string
  full_name?: string
  avatar_url?: string
  created_at: string
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterCredentials {
  email: string
  password: string
  full_name: string
}

export interface AuthResponse {
  user: User
  session: any
}

export interface ApiError {
  message: string
  statusCode?: number
}

// Supabase specific types
export type AuthUser = SupabaseUser
export type Session = any
