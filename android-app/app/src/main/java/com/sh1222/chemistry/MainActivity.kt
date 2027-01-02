package com.sh1222.chemistry

import android.annotation.SuppressLint
import android.content.ContentValues
import android.content.Context
import android.content.Intent
import android.graphics.Color
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.os.Environment
import android.print.PrintAttributes
import android.print.PrintManager
import android.provider.MediaStore
import android.util.Base64
import android.view.Gravity
import android.view.View
import android.view.ViewGroup
import android.view.WindowManager
import android.webkit.JavascriptInterface
import android.webkit.ValueCallback
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.Button
import android.widget.FrameLayout
import android.widget.LinearLayout
import android.widget.TextView
import android.widget.Toast
import androidx.activity.OnBackPressedCallback
import androidx.activity.result.contract.ActivityResultContracts
import androidx.appcompat.app.AppCompatActivity
import androidx.biometric.BiometricManager
import androidx.biometric.BiometricPrompt
import androidx.core.content.ContextCompat
import androidx.core.view.ViewCompat
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat
import androidx.webkit.WebViewAssetLoader
import java.nio.charset.StandardCharsets

class MainActivity : AppCompatActivity() {

    private lateinit var rootLayout: FrameLayout
    private lateinit var webView: WebView
    private lateinit var lockOverlay: LinearLayout
    private lateinit var lockStatusText: TextView
    private var filePathCallback: ValueCallback<Array<Uri>>? = null
    private var pendingBytes: ByteArray? = null
    private var isUnlocked: Boolean = false
    private var backgroundedAtMs: Long = 0L
    private val relockTimeoutMs: Long = 5 * 60 * 1000L // 5 min background auto-lock

    private val fileChooserLauncher =
        registerForActivityResult(ActivityResultContracts.StartActivityForResult()) { result ->
            val uris = WebChromeClient.FileChooserParams.parseResult(result.resultCode, result.data)
            filePathCallback?.onReceiveValue(uris)
            filePathCallback = null
        }

    private val createDocLauncher =
        registerForActivityResult(ActivityResultContracts.StartActivityForResult()) { result ->
            val bytes = pendingBytes
            pendingBytes = null
            val uri = result.data?.data
            if (result.resultCode == RESULT_OK && uri != null && bytes != null) {
                try {
                    contentResolver.openOutputStream(uri)?.use { it.write(bytes) }
                    Toast.makeText(this, "File saved successfully", Toast.LENGTH_SHORT).show()
                } catch (e: Exception) {
                    Toast.makeText(this, "Could not save file", Toast.LENGTH_SHORT).show()
                }
            }
        }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        // Block screenshots and app-switcher preview thumbnails of private study material
        window.setFlags(
            WindowManager.LayoutParams.FLAG_SECURE,
            WindowManager.LayoutParams.FLAG_SECURE
        )

        // Android 15 (targetSdk 35) safe edge-to-edge handling with explicit system bar & IME insets
        WindowCompat.setDecorFitsSystemWindows(window, false)
        val initialBarColor = Color.parseColor("#0A0A0A")
        @Suppress("DEPRECATION")
        window.statusBarColor = initialBarColor
        @Suppress("DEPRECATION")
        window.navigationBarColor = Color.parseColor("#0A0A0A")

        rootLayout = FrameLayout(this).apply {
            setBackgroundColor(initialBarColor)
            layoutParams = ViewGroup.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
            )
        }

        webView = WebView(this).apply {
            layoutParams = FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT,
                FrameLayout.LayoutParams.MATCH_PARENT
            )
            overScrollMode = View.OVER_SCROLL_NEVER
            isHorizontalScrollBarEnabled = false
            isVerticalScrollBarEnabled = true
            isScrollContainer = true
        }

        rootLayout.addView(webView)
        lockOverlay = buildNativeLockOverlay()
        rootLayout.addView(lockOverlay)
        setContentView(rootLayout)

        // Apply crisp system bar, notch/cutout & keyboard padding so content never slides under bars
        ViewCompat.setOnApplyWindowInsetsListener(rootLayout) { view, windowInsets ->
            val insets = windowInsets.getInsets(
                WindowInsetsCompat.Type.systemBars() or
                    WindowInsetsCompat.Type.displayCutout() or
                    WindowInsetsCompat.Type.ime()
            )
            view.setPadding(insets.left, insets.top, insets.right, insets.bottom)
            WindowInsetsCompat.CONSUMED
        }

        val insetsController = WindowInsetsControllerCompat(window, rootLayout)
        insetsController.isAppearanceLightStatusBars = false
        insetsController.isAppearanceLightNavigationBars = false

        val assetLoader = WebViewAssetLoader.Builder()
            .addPathHandler("/assets/", WebViewAssetLoader.AssetsPathHandler(this))
            .build()

        with(webView.settings) {
            javaScriptEnabled = true
            domStorageEnabled = true
            allowFileAccess = false
            allowContentAccess = true
            // Enable smooth native pinch-to-zoom for answers, equations, tables & diagrams
            // while hiding the old floating +/- overlay buttons.
            setSupportZoom(true)
            builtInZoomControls = true
            displayZoomControls = false
            useWideViewPort = true
            loadWithOverviewMode = true
            mediaPlaybackRequiresUserGesture = false
            mixedContentMode = WebSettings.MIXED_CONTENT_NEVER_ALLOW
        }

        webView.addJavascriptInterface(AndroidBridge(), "AndroidBridge")
        webView.addJavascriptInterface(AndroidVaultBridge(), "AndroidVaultBridge")

        webView.webViewClient = object : WebViewClient() {
            override fun shouldInterceptRequest(
                view: WebView,
                request: WebResourceRequest
            ): WebResourceResponse? {
                return assetLoader.shouldInterceptRequest(request.url)
            }

            override fun shouldOverrideUrlLoading(
                view: WebView,
                request: WebResourceRequest
            ): Boolean {
                val url = request.url.toString()
                if (url.startsWith("https://appassets.androidplatform.net/")) {
                    return false
                }
                return try {
                    startActivity(Intent(Intent.ACTION_VIEW, request.url))
                    true
                } catch (_: Exception) {
                    true
                }
            }
        }

        webView.webChromeClient = object : WebChromeClient() {
            override fun onShowFileChooser(
                webView: WebView?,
                filePathCallback: ValueCallback<Array<Uri>>?,
                fileChooserParams: FileChooserParams?
            ): Boolean {
                this@MainActivity.filePathCallback?.onReceiveValue(null)
                this@MainActivity.filePathCallback = filePathCallback
                return try {
                    val intent = fileChooserParams?.createIntent() ?: Intent(Intent.ACTION_GET_CONTENT).apply {
                        addCategory(Intent.CATEGORY_OPENABLE)
                        type = "*/*"
                    }
                    fileChooserLauncher.launch(intent)
                    true
                } catch (_: Exception) {
                    this@MainActivity.filePathCallback = null
                    false
                }
            }
        }

        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                webView.evaluateJavascript(
                    """
                    (function() {
                      var m = document.querySelector('.modal-bg.open');
                      if (m && window.closeModal) { window.closeModal(m.id); return 'handled'; }
                      var sb = document.getElementById('sidebar');
                      if (sb && sb.classList.contains('open') && window.toggleSidebar) { window.toggleSidebar(false); return 'handled'; }
                      return 'none';
                    })()
                    """.trimIndent()
                ) { res ->
                    if (res != null && res.contains("handled")) return@evaluateJavascript
                    if (webView.canGoBack()) {
                        webView.goBack()
                    } else {
                        isEnabled = false
                        onBackPressedDispatcher.onBackPressed()
                    }
                }
            }
        })

        if (savedInstanceState != null) {
            webView.restoreState(savedInstanceState)
        } else {
            webView.loadUrl("https://appassets.androidplatform.net/assets/index.html")
        }

        // Gate access with native Android OS BiometricPrompt / Device Credential
        lockVault(autoPrompt = true)
    }

    override fun onStop() {
        super.onStop()
        backgroundedAtMs = System.currentTimeMillis()
    }

    override fun onStart() {
        super.onStart()
        if (isUnlocked && backgroundedAtMs > 0L &&
            System.currentTimeMillis() - backgroundedAtMs >= relockTimeoutMs
        ) {
            lockVault(autoPrompt = true)
        }
    }

    private fun buildNativeLockOverlay(): LinearLayout {
        return LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            gravity = Gravity.CENTER
            setBackgroundColor(Color.parseColor("#0A0A0A"))
            setPadding(64, 64, 64, 64)
            isClickable = true
            isFocusable = true
            layoutParams = FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT,
                FrameLayout.LayoutParams.MATCH_PARENT
            )

            addView(TextView(context).apply {
                text = "PRIVATE STUDY VAULT"
                textSize = 20f
                setTextColor(Color.parseColor("#FFC400"))
                gravity = Gravity.CENTER
            })
            addView(TextView(context).apply {
                text = "AUTHORIZED OWNER ACCESS ONLY"
                textSize = 12f
                setTextColor(Color.parseColor("#38BDF8"))
                gravity = Gravity.CENTER
                setPadding(0, 12, 0, 36)
            })
            lockStatusText = TextView(context).apply {
                text = "Verify with fingerprint, face, or device PIN to unlock."
                textSize = 14f
                setTextColor(Color.parseColor("#CBD5E1"))
                gravity = Gravity.CENTER
                setPadding(0, 0, 0, 42)
            }
            addView(lockStatusText)
            addView(Button(context).apply {
                text = "Unlock with Biometrics / PIN"
                setBackgroundColor(Color.parseColor("#FFC400"))
                setTextColor(Color.parseColor("#0A0A0A"))
                setOnClickListener { promptDeviceAuth() }
            })
        }
    }

    private fun lockVault(autoPrompt: Boolean) {
        isUnlocked = false
        webView.visibility = View.INVISIBLE
        lockOverlay.visibility = View.VISIBLE
        if (autoPrompt) promptDeviceAuth()
    }

    private fun unlockVault() {
        isUnlocked = true
        backgroundedAtMs = 0L
        lockOverlay.visibility = View.GONE
        webView.visibility = View.VISIBLE
    }

    private fun promptDeviceAuth() {
        val authenticators =
            BiometricManager.Authenticators.BIOMETRIC_STRONG or
                BiometricManager.Authenticators.DEVICE_CREDENTIAL
        val bm = BiometricManager.from(this)
        when (bm.canAuthenticate(authenticators)) {
            BiometricManager.BIOMETRIC_SUCCESS -> {
                val executor = ContextCompat.getMainExecutor(this)
                val prompt = BiometricPrompt(
                    this,
                    executor,
                    object : BiometricPrompt.AuthenticationCallback() {
                        override fun onAuthenticationSucceeded(result: BiometricPrompt.AuthenticationResult) {
                            unlockVault()
                        }

                        override fun onAuthenticationError(errorCode: Int, errString: CharSequence) {
                            lockStatusText.text = "Authentication required: $errString"
                        }

                        override fun onAuthenticationFailed() {
                            lockStatusText.text = "Verification failed. Try again."
                        }
                    }
                )
                val info = BiometricPrompt.PromptInfo.Builder()
                    .setTitle("Private Study Vault")
                    .setSubtitle("Owner verification required")
                    .setAllowedAuthenticators(authenticators)
                    .build()
                prompt.authenticate(info)
            }
            BiometricManager.BIOMETRIC_ERROR_NONE_ENROLLED -> {
                lockStatusText.text = "No screen lock or biometric enrolled. Enable PIN/fingerprint in Android Settings."
            }
            else -> {
                lockStatusText.text = "Device authentication unavailable. Enable a secure screen lock in Android Settings."
            }
        }
    }

    inner class AndroidVaultBridge {
        @JavascriptInterface
        fun lockNow() {
            runOnUiThread { lockVault(autoPrompt = false) }
        }
    }

    override fun onSaveInstanceState(outState: Bundle) {
        super.onSaveInstanceState(outState)
        webView.saveState(outState)
    }

    inner class AndroidBridge {
        @JavascriptInterface
        fun setThemeColor(hex: String) {
            runOnUiThread {
                try {
                    val color = Color.parseColor(hex)
                    rootLayout.setBackgroundColor(color)
                    @Suppress("DEPRECATION")
                    window.statusBarColor = color
                } catch (_: Exception) {
                    // Ignore malformed color values
                }
            }
        }

        @JavascriptInterface
        fun saveFile(filename: String, mimeType: String, payload: String, isBase64: Boolean) {
            val bytes = try {
                if (isBase64) {
                    val pure = payload.substringAfter("base64,", payload)
                    Base64.decode(pure, Base64.DEFAULT)
                } else {
                    payload.toByteArray(StandardCharsets.UTF_8)
                }
            } catch (_: Exception) {
                return
            }

            runOnUiThread {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                    try {
                        val values = ContentValues().apply {
                            put(MediaStore.Downloads.DISPLAY_NAME, filename)
                            put(MediaStore.Downloads.MIME_TYPE, mimeType)
                            put(MediaStore.Downloads.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS)
                        }
                        val uri = contentResolver.insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, values)
                        if (uri != null) {
                            contentResolver.openOutputStream(uri)?.use { it.write(bytes) }
                            Toast.makeText(
                                this@MainActivity,
                                "Saved to Downloads/$filename",
                                Toast.LENGTH_LONG
                            ).show()
                            return@runOnUiThread
                        }
                    } catch (_: Exception) {
                        // Fall through to document picker below
                    }
                }

                pendingBytes = bytes
                val intent = Intent(Intent.ACTION_CREATE_DOCUMENT).apply {
                    addCategory(Intent.CATEGORY_OPENABLE)
                    type = mimeType
                    putExtra(Intent.EXTRA_TITLE, filename)
                }
                createDocLauncher.launch(intent)
            }
        }

        @JavascriptInterface
        fun printPage() {
            runOnUiThread {
                val pm = getSystemService(Context.PRINT_SERVICE) as? PrintManager ?: return@runOnUiThread
                val adapter = webView.createPrintDocumentAdapter("SH1222-ME1308-Notes")
                pm.print("Study Portal Print", adapter, PrintAttributes.Builder().build())
            }
        }
    }
}
