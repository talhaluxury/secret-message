package com.secretmessage.app.ui.navigation

import androidx.compose.runtime.Composable
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.rememberNavController
import com.secretmessage.app.ui.home.HomeScreen

object Routes {
    const val HOME = "home"
}

/** Navigation graph. Phase 2 adds the remaining screens; Phase 5 adds the secret-link route. */
@Composable
fun AppNavHost() {
    val navController = rememberNavController()
    NavHost(navController = navController, startDestination = Routes.HOME) {
        composable(Routes.HOME) { HomeScreen() }
    }
}
