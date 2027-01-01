# Keep WebView JavascriptInterface methods intact
-keepclassmembers class com.sh1222.chemistry.MainActivity$AndroidBridge {
    @android.webkit.JavascriptInterface <methods>;
}
