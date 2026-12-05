// Server only: never import this from a client component (it reads the service-role key).
import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import { NextResponse } from 'next/server'
import { createServerSupabaseClient } from './supabase-server'

export function createServiceClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false, autoRefreshToken: false } }
  )
}

type AdminCheck =
  | { error: NextResponse; supabase?: never }
  | { error?: never; supabase: SupabaseClient }

/**
 * Allows a request only if it carries a valid session belonging to an admin.
 * The role comes from the customers table, never from user_metadata (users can edit that).
 */
export async function requireAdmin(): Promise<AdminCheck> {
  const auth = await createServerSupabaseClient()
  // getUser() verifies the token with Supabase; getSession() would trust the cookie.
  const { data: { user }, error: authError } = await auth.auth.getUser()
  if (authError || !user) {
    return { error: NextResponse.json({ error: 'Not signed in' }, { status: 401 }) }
  }

  const supabase = createServiceClient()
  const { data: customer, error } = await supabase
    .from('customers')
    .select('is_admin')
    .eq('id', user.id)
    .single()

  if (error || customer?.is_admin !== true) {
    return { error: NextResponse.json({ error: 'Admin access required' }, { status: 403 }) }
  }

  return { supabase }
}
