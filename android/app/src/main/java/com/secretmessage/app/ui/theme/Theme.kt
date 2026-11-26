package com.secretmessage.app.ui.theme

import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable

private val DarkColors = darkColorScheme(
    primary = Silver,
    onPrimary = Black,
    secondary = SilverDim,
    background = Black,
    onBackground = White,
    surface = Charcoal,
    onSurface = White,
    surfaceVariant = CharcoalHigh,
    onSurfaceVariant = Silver,
)

private val LightColors = lightColorScheme(
    primary = Charcoal,
    onPrimary = White,
    secondary = SilverDim,
    background = White,
    onBackground = Black,
    surface = androidx.compose.ui.graphics.Color(0xFFEDEEF1),
    onSurface = Black,
)

@Composable
fun SecretMessageTheme(
    darkTheme: Boolean = isSystemInDarkTheme(),
    content: @Composable () -> Unit,
) {
    MaterialTheme(
        colorScheme = if (darkTheme) DarkColors else LightColors,
        typography = AppTypography,
        content = content,
    )
}
