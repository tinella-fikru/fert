import { createClient, type SupabaseClient } from '@supabase/supabase-js'

let _admin: SupabaseClient | undefined
let _anon: SupabaseClient | undefined

/**
 * Service-role client — full access, server only.
 * Used for orders, customers, appointments, admin operations.
 */
export function supabaseAdmin(): SupabaseClient {
  if (!_admin) {
    const config = useRuntimeConfig()
    _admin = createClient(config.public.supabaseUrl, config.supabaseServiceRoleKey, {
      auth: { persistSession: false },
    })
  }
  return _admin
}

/** Fail fast when Supabase is unreachable so catalog pages fall back instead of hanging. */
const CATALOG_TIMEOUT_MS = 3000

/**
 * Anon client — published-catalog reads only (RLS enforced).
 */
export function supabaseAnon(): SupabaseClient {
  if (!_anon) {
    const config = useRuntimeConfig()
    _anon = createClient(config.public.supabaseUrl, config.public.supabaseAnonKey, {
      auth: { persistSession: false },
      global: {
        fetch: (input, init) =>
          fetch(input, { ...init, signal: init?.signal ?? AbortSignal.timeout(CATALOG_TIMEOUT_MS) }),
      },
    })
  }
  return _anon
}
