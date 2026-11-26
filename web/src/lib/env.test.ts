import { describe, expect, it } from 'vitest'
import { isBackendConfigured, readEnv } from './env'

describe('readEnv', () => {
  it('returns empty strings for missing values', () => {
    expect(readEnv({})).toEqual({ supabaseUrl: '', supabaseAnonKey: '', appLinkHost: '' })
  })

  it('trims values and ignores non-strings', () => {
    const env = readEnv({ VITE_SUPABASE_URL: '  https://a.supabase.co ', VITE_SUPABASE_ANON_KEY: 42 })
    expect(env.supabaseUrl).toBe('https://a.supabase.co')
    expect(env.supabaseAnonKey).toBe('')
  })
})

describe('isBackendConfigured', () => {
  it('is false for empty config', () => {
    expect(isBackendConfigured(readEnv({}))).toBe(false)
  })

  it('is false for placeholder values from .env.example', () => {
    const env = readEnv({
      VITE_SUPABASE_URL: 'https://YOUR-PROJECT-REF.supabase.co',
      VITE_SUPABASE_ANON_KEY: 'YOUR_SUPABASE_ANON_KEY',
    })
    expect(isBackendConfigured(env)).toBe(false)
  })

  it('is false for non-https URLs', () => {
    const env = readEnv({ VITE_SUPABASE_URL: 'http://abc.supabase.co', VITE_SUPABASE_ANON_KEY: 'k' })
    expect(isBackendConfigured(env)).toBe(false)
  })

  it('is true for real-looking values', () => {
    const env = readEnv({ VITE_SUPABASE_URL: 'https://abcdefgh.supabase.co', VITE_SUPABASE_ANON_KEY: 'eyJhbGci' })
    expect(isBackendConfigured(env)).toBe(true)
  })
})
