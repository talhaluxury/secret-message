package com.secretmessage.app.ui.home

import androidx.lifecycle.ViewModel
import com.secretmessage.app.BuildConfig
import com.secretmessage.app.core.AppConfig
import dagger.hilt.android.lifecycle.HiltViewModel
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import javax.inject.Inject

data class HomeUiState(
    val versionName: String,
    val backendConfigured: Boolean,
    val linkHost: String,
)

@HiltViewModel
class HomeViewModel @Inject constructor(
    config: AppConfig,
) : ViewModel() {

    private val _uiState = MutableStateFlow(
        HomeUiState(
            versionName = BuildConfig.VERSION_NAME,
            backendConfigured = config.isBackendConfigured,
            linkHost = config.linkHost,
        ),
    )
    val uiState: StateFlow<HomeUiState> = _uiState.asStateFlow()
}
