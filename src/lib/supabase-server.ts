import { createServerClient } from '@supabase/auth-helpers-nextjs'
import { cookies } from 'next/headers'
import type { SerializeOptions } from 'cookie'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const createServerSupabaseClient = async () => {
  const cookieStore = await cookies()
  return createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      get(name: string) {
        return cookieStore.get(name)?.value
      },
      set(name: string, value: string, options: SerializeOptions) {
        cookieStore.set({ name, value, ...options })
      },
      remove(name: string, options: SerializeOptions) {
        cookieStore.set({ name, value: '', ...options })
      },
    },
  })
}

export { createClient } from './supabase'
