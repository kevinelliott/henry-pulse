import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export function createServiceClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )
}

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          user_id: string
          business_name: string
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          business_name?: string
          created_at?: string
        }
        Update: {
          business_name?: string
        }
      }
      surveys: {
        Row: {
          id: string
          user_id: string
          title: string
          slug: string
          nps_question: string
          is_active: boolean
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          title: string
          slug: string
          nps_question?: string
          is_active?: boolean
          created_at?: string
        }
        Update: {
          title?: string
          nps_question?: string
          is_active?: boolean
        }
      }
      responses: {
        Row: {
          id: string
          survey_id: string
          score: number
          comment: string | null
          respondent_email: string | null
          ip_address: string | null
          created_at: string
        }
        Insert: {
          id?: string
          survey_id: string
          score: number
          comment?: string | null
          respondent_email?: string | null
          ip_address?: string | null
          created_at?: string
        }
        Update: never
      }
    }
  }
}
