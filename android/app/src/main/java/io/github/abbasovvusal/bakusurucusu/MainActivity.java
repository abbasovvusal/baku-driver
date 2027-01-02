package io.github.abbasovvusal.bakusurucusu;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.app.AlertDialog;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.pm.ActivityInfo;
import android.content.pm.PackageInfo;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.ConsoleMessage;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.window.OnBackInvokedDispatcher;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.util.HashMap;
import java.util.Map;

/** Shows the bundled game full screen. The game files come from the app itself, so it works without internet. */
public class MainActivity extends Activity {
    /** Reserved by Google for content bundled in apps, it never reaches the network. */
    private static final String HOST = "appassets.androidplatform.net";
    private static final String START = "https://" + HOST + "/game/index.html";
    private static final int MIN_CHROME = 89;

    private static final Map<String, String> MIME = new HashMap<>();
    static {
        MIME.put("html", "text/html");
        MIME.put("js", "text/javascript");
        MIME.put("css", "text/css");
        MIME.put("json", "application/json");
        MIME.put("webp", "image/webp");
        MIME.put("mp3", "audio/mpeg");
        MIME.put("woff2", "font/woff2");
        MIME.put("txt", "text/plain");
        MIME.put("md", "text/plain");
    }

    private FrameLayout root;
    private WebView web;
    private GameBridge bridge;
    private OpeningView opening;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        root = new FrameLayout(this);
        root.setBackgroundColor(Color.rgb(0x2b, 0x10, 0x38));
        setContentView(root);
        hideBars();
        if (Build.VERSION.SDK_INT >= 33) {
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::back);
        }
        if (Build.VERSION.SDK_INT >= 30) getWindow().setDecorFitsSystemWindows(false);
        if (!webViewOk()) return;
        bridge = new GameBridge(this);
        WebView.setWebContentsDebuggingEnabled(BuildConfig.DEBUG);
        open();
        opening = new OpeningView(this);
        root.addView(opening, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        // If the page never says it is ready, the player still gets to it.
        root.postDelayed(this::ready, 20000);
    }

    private void open() {
        web = new WebView(this);
        web.setBackgroundColor(Color.rgb(0x2b, 0x10, 0x38));
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setVerticalScrollBarEnabled(false);
        web.setHorizontalScrollBarEnabled(false);
        web.setLongClickable(false);
        web.setHapticFeedbackEnabled(false);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setSupportZoom(false);
        // The phone's font size setting would break the game's buttons.
        s.setTextZoom(100);
        web.setWebViewClient(new Client());
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onConsoleMessage(ConsoleMessage m) {
                return !BuildConfig.DEBUG;
            }
        });
        bridge.attach(web);
        web.addJavascriptInterface(bridge, "AndroidApp");
        root.addView(web, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        web.requestFocus();
        web.loadUrl(START);
    }

    private final class Client extends WebViewClient {
        @Override
        public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
            Uri u = r.getUrl();
            if (!HOST.equals(u.getHost())) return null;
            String path = u.getPath();
            if (path != null && path.startsWith("/game/") && !path.contains("..")) {
                try {
                    String ext = path.substring(path.lastIndexOf('.') + 1);
                    String mime = MIME.getOrDefault(ext, "application/octet-stream");
                    boolean text = mime.startsWith("text/") || mime.equals("application/json");
                    return new WebResourceResponse(mime, text ? "utf-8" : null, getAssets().open(path.substring(1)));
                } catch (IOException e) {
                    // falls through to 404
                }
            }
            return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", new HashMap<>(), new ByteArrayInputStream(new byte[0]));
        }

        @Override
        public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
            Uri u = r.getUrl();
            if (HOST.equals(u.getHost())) return false;
            openOutside(u);
            return true;
        }

        /** Android closes the page's process when memory runs out. The game saves its position, so it can be opened again. */
        @Override
        public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
            if (v != web) return true;
            root.removeView(web);
            web.destroy();
            web = null;
            ready();
            if (isFinishing() || isDestroyed()) return true;
            new AlertDialog.Builder(MainActivity.this)
                    .setMessage("Telefonun yaddaşı çatmadı və oyun dayandı. Yerin yadda saxlanılıb.")
                    .setCancelable(false)
                    .setPositiveButton("Yenidən aç", (x, y) -> open())
                    .setNegativeButton("Çıx", (x, y) -> finish())
                    .show();
            return true;
        }
    }

    /** The garage is ready: the opening picture fades away. */
    void ready() {
        OpeningView o = opening;
        if (o == null) return;
        opening = null;
        o.animate().alpha(0f).setDuration(350).withEndAction(() -> root.removeView(o)).start();
    }

    void openOutside(Uri u) {
        String scheme = u.getScheme();
        if (!"https".equals(scheme) && !"http".equals(scheme) && !"mailto".equals(scheme)) return;
        try {
            startActivity(new Intent(Intent.ACTION_VIEW, u));
        } catch (ActivityNotFoundException e) {
            // no browser on the phone
        }
    }

    void orient(boolean landscape) {
        setRequestedOrientation(landscape ? ActivityInfo.SCREEN_ORIENTATION_USER_LANDSCAPE : ActivityInfo.SCREEN_ORIENTATION_PORTRAIT);
    }

    /** Back closes the open page or pauses the game; only the garage leaves the app. */
    private void back() {
        if (web == null) {
            finish();
            return;
        }
        web.evaluateJavascript("window.__back?__back():false", r -> {
            if (!"true".equals(r)) moveTaskToBack(true);
        });
    }

    /** Only Android 12 and older call this; newer versions use the callback registered in onCreate. */
    @Override
    @SuppressWarnings("deprecation")
    @SuppressLint("GestureBackNavigation")
    public void onBackPressed() {
        back();
    }

    private boolean webViewOk() {
        PackageInfo p = WebView.getCurrentWebViewPackage();
        int major = 0;
        if (p != null && p.versionName != null) {
            try {
                major = Integer.parseInt(p.versionName.split("\\.")[0]);
            } catch (NumberFormatException e) {
                major = MIN_CHROME; // unusual version text: let it try
            }
        }
        if (major >= MIN_CHROME) return true;
        new AlertDialog.Builder(this)
                .setMessage("Oyun üçün \"Android System WebView\" proqramını Google Play-dən yeniləmək lazımdır.")
                .setCancelable(false)
                .setPositiveButton("Yenilə", (x, y) -> {
                    openOutside(Uri.parse("https://play.google.com/store/apps/details?id=com.google.android.webview"));
                    finish();
                })
                .setNegativeButton("Çıx", (x, y) -> finish())
                .show();
        return false;
    }

    @SuppressWarnings("deprecation")
    private void hideBars() {
        if (Build.VERSION.SDK_INT >= 30) {
            WindowInsetsController c = getWindow().getDecorView().getWindowInsetsController();
            if (c != null) {
                c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
                c.hide(WindowInsets.Type.systemBars());
            }
        } else {
            getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN
                    | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                    | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
        }
    }

    @Override
    public void onWindowFocusChanged(boolean focus) {
        super.onWindowFocusChanged(focus);
        if (focus) hideBars();
    }

    @Override
    protected void onPause() {
        super.onPause();
        if (bridge != null) bridge.cancel();
        if (web != null) web.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (web != null) web.onResume();
    }

    @Override
    protected void onDestroy() {
        if (bridge != null) bridge.close();
        if (web != null) {
            root.removeView(web);
            web.destroy();
            web = null;
        }
        super.onDestroy();
    }
}
