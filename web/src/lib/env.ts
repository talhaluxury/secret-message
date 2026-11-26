/**
 * Public, build-time configuration (VITE_* variables are embedded in the bundle).
 * Only the Supabase URL and anon (public) key belong here.
 * The service-role key must NEVER be placed in a VITE_* variable.
 */
export interface PublicEnv {
  supabaseUrl: string
  supabaseAnonKey: string
  appLinkHost: string
}

type RawEnv = Record<string, unknown>

function str(value: unknown): string {
  return typeof value === 'string' ? value.trim() : ''
}

export function readEnv(raw: RawEnv = import.meta.env as RawEnv): PublicEnv {
  return {
    supabaseUrl: str(raw.VITE_SUPABASE_URL),
    supabaseAnonKey: str(raw.VITE_SUPABASE_ANON_KEY),
    appLinkHost: str(raw.VITE_APP_LINK_HOST),
  }
}

/** True only when real (non-placeholder) backend values were supplied at build time. */
export function isBackendConfigured(env: PublicEnv): boolean {
  return (
    env.supabaseUrl.startsWith('https://') &&
    !/YOUR-/i.test(env.supabaseUrl) &&
    env.supabaseAnonKey.length > 0 &&
    !/YOUR_/i.test(env.supabaseAnonKey)
  )
}
