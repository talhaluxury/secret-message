package com.secretmessage.app.core

/**
 * Public, build-time configuration. Contains only values that are safe to ship inside an APK:
 * the Supabase project URL, the Supabase anon (public) key and the secret-link host.
 * The Supabase service-role key must NEVER be added here.
 */
data class AppConfig(
    val supabaseUrl: String,
    val supabaseAnonKey: String,
    val linkHost: String,
) {
    /** True only when real (non-placeholder) backend values were supplied at build time. */
    val isBackendConfigured: Boolean
        get() = supabaseUrl.startsWith("https://") &&
            !supabaseUrl.contains("YOUR-", ignoreCase = true) &&
            supabaseAnonKey.isNotBlank() &&
            !supabaseAnonKey.contains("YOUR_", ignoreCase = true)
}
