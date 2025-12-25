'use client'

import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { User, Session } from '@supabase/supabase-js'
import { createClient } from './supabase'

type AuthContextType = {
  user: (User & { is_admin?: boolean }) | null
  session: Session | null
  loading: boolean
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Prevent spamming the console if the DB has a recursive policy error
let _hasLoggedCustomerPolicyError = false

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<(User & { is_admin?: boolean }) | null>(null)
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)
  const supabase = useMemo(() => createClient(), [])
  const router = useRouter()

  useEffect(() => {
    // Get initial session
    const getSession = async () => {
      try {
        const sessRes = await supabase.auth.getSession()
        const session = sessRes.data?.session ?? null

        if (session?.user) {
          const { data: customer, error } = await supabase
            .from('customers')
            .select('is_admin')
            .eq('id', session.user.id)
            .single()

          if (error) {
            const msg = (error.message || String(error)).toString()
            // Suppress repetitive recursive policy error logs while still surfacing once
            if (msg.includes('infinite recursion detected in policy')) {
              if (!_hasLoggedCustomerPolicyError) {
                console.error('Auth:getSession customer fetch error:', msg)
                _hasLoggedCustomerPolicyError = true
              }
            } else {
              console.error('Auth:getSession customer fetch error:', msg)
            }
          }

          console.debug('Auth:init session.user.id=', session.user.id, 'customer.is_admin=', customer?.is_admin)

          const isAdminFromMeta = (session.user.user_metadata as Record<string, unknown>)?.is_admin as boolean | undefined
          setUser({ ...session.user, is_admin: customer?.is_admin ?? isAdminFromMeta ?? false })
        } else {
          setUser(null)
        }

        setSession(session)
        setLoading(false)
      } catch (err) {
        console.error('Auth:getSession unexpected error:', err)
        setUser(null)
        setSession(null)
        setLoading(false)
      }
    }

    getSession()

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (session?.user) {
          // Try to get existing customer record
          let customer: { is_admin: boolean } | null
          const { data, error } = await supabase
            .from('customers')
            .select('is_admin')
            .eq('id', session.user.id)
            .single()
          customer = data

          // If customer record doesn't exist, create one
          if (error && error.code === 'PGRST116') {
            const { data: newCustomer, error: insertError } = await supabase
              .from('customers')
              .insert({
                id: session.user.id,
                email: session.user.email,
                full_name: session.user.user_metadata?.full_name || '',
                is_admin: false,
              })
              .select('is_admin')
              .single()

            if (!insertError && newCustomer) {
              customer = newCustomer
            }
          }

          if (error && error.code !== 'PGRST116') {
            const msg = (error.message || String(error)).toString()
            if (msg.includes('infinite recursion detected in policy')) {
              if (!_hasLoggedCustomerPolicyError) {
                console.error('Auth:onAuthStateChange customer fetch error:', msg)
                _hasLoggedCustomerPolicyError = true
              }
            } else {
              console.error('Auth:onAuthStateChange customer fetch error:', msg)
            }
          }

          console.debug('Auth:onAuthStateChange event=', event, 'user.id=', session.user.id, 'customer.is_admin=', customer?.is_admin)

          const isAdminFromMeta = (session.user.user_metadata as Record<string, unknown>)?.is_admin as boolean | undefined
          setUser({ ...session.user, is_admin: customer?.is_admin ?? isAdminFromMeta ?? false })
        } else {
          setUser(null)
        }
        setSession(session)
        setLoading(false)
      }
    )

    return () => subscription.unsubscribe()
  }, [supabase])

  const signOut = async () => {
    try {
      await supabase.auth.signOut()
      // Redirect to home page after sign out
      router.push('/')
    } catch (error) {
      console.error('Error signing out:', error)
    }
  }

  const value = {
    user,
    session,
    loading,
    signOut,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
