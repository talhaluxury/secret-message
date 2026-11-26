package com.secretmessage.app.core

import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class AppConfigTest {

    @Test
    fun emptyValues_areNotConfigured() {
        assertFalse(AppConfig("", "", "links.example.invalid").isBackendConfigured)
    }

    @Test
    fun placeholderValues_areNotConfigured() {
        val config = AppConfig("https://YOUR-PROJECT-REF.supabase.co", "YOUR_SUPABASE_ANON_KEY", "x.com")
        assertFalse(config.isBackendConfigured)
    }

    @Test
    fun plainHttpUrl_isNotConfigured() {
        assertFalse(AppConfig("http://abc.supabase.co", "anon", "x.com").isBackendConfigured)
    }

    @Test
    fun realLookingValues_areConfigured() {
        assertTrue(AppConfig("https://abcdefgh.supabase.co", "eyJhbGciOi", "x.com").isBackendConfigured)
    }
}
