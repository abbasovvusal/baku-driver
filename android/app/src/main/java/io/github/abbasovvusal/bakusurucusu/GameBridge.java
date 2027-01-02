package io.github.abbasovvusal.bakusurucusu;

import android.app.Activity;
import android.content.ContentResolver;
import android.content.ContentValues;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.os.Environment;
import android.provider.MediaStore;
import android.speech.tts.TextToSpeech;
import android.util.Base64;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;

import java.io.IOException;
import java.io.OutputStream;
import java.util.Locale;

/** What a browser gives the game and a WebView does not: sharing, saving photos, the navigator's voice, screen direction. Used by web/android.js. */
public class GameBridge {
    private final Activity act;
    private WebView web;
    private TextToSpeech tts;
    private volatile String voices = "";

    GameBridge(Activity a) {
        act = a;
        tts = new TextToSpeech(a, status -> {
            if (status != TextToSpeech.SUCCESS || tts == null) return;
            StringBuilder b = new StringBuilder();
            for (String l : new String[]{"az-AZ", "tr-TR"}) {
                try {
                    if (tts.isLanguageAvailable(Locale.forLanguageTag(l)) >= TextToSpeech.LANG_AVAILABLE) b.append(b.length() > 0 ? "," : "").append(l);
                } catch (RuntimeException e) {
                    // some speech engines throw for languages they do not know
                }
            }
            voices = b.toString();
            act.runOnUiThread(() -> {
                if (web != null) web.evaluateJavascript("window.__voices&&__voices()", null);
            });
        });
    }

    void attach(WebView w) {
        web = w;
    }

    void close() {
        web = null;
        if (tts != null) tts.shutdown();
        tts = null;
    }

    @JavascriptInterface
    public String voices() {
        return voices;
    }

    @JavascriptInterface
    public void speak(String text, String lang, float volume) {
        TextToSpeech t = tts;
        if (t == null) return;
        t.setLanguage(Locale.forLanguageTag(lang));
        Bundle b = new Bundle();
        b.putFloat(TextToSpeech.Engine.KEY_PARAM_VOLUME, Math.max(0f, Math.min(1f, volume)));
        t.speak(text, TextToSpeech.QUEUE_ADD, b, "oyun");
    }

    @JavascriptInterface
    public void cancel() {
        TextToSpeech t = tts;
        if (t != null) t.stop();
    }

    @JavascriptInterface
    public void share(String text) {
        act.runOnUiThread(() -> act.startActivity(Intent.createChooser(new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, text), null)));
    }

    @JavascriptInterface
    public void ready() {
        act.runOnUiThread(() -> ((MainActivity) act).ready());
    }

    @JavascriptInterface
    public void landscape(boolean on) {
        act.runOnUiThread(() -> ((MainActivity) act).orient(on));
    }

    /** Saves a JPEG to the gallery (Pictures/Bakı sürücüsü) and, if asked, opens the share list. */
    @JavascriptInterface
    public boolean photo(String base64, String name, boolean share) {
        ContentResolver r = act.getContentResolver();
        ContentValues v = new ContentValues();
        v.put(MediaStore.Images.Media.DISPLAY_NAME, name);
        v.put(MediaStore.Images.Media.MIME_TYPE, "image/jpeg");
        v.put(MediaStore.Images.Media.RELATIVE_PATH, Environment.DIRECTORY_PICTURES + "/Bakı sürücüsü");
        v.put(MediaStore.Images.Media.IS_PENDING, 1);
        Uri u = null;
        try {
            u = r.insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, v);
            if (u == null) return false;
            try (OutputStream o = r.openOutputStream(u)) {
                if (o == null) throw new IOException("no stream");
                o.write(Base64.decode(base64, Base64.DEFAULT));
            }
            v.clear();
            v.put(MediaStore.Images.Media.IS_PENDING, 0);
            r.update(u, v, null, null);
        } catch (IOException | RuntimeException e) {
            if (u != null) r.delete(u, null, null);
            return false;
        }
        if (share) {
            Uri f = u;
            act.runOnUiThread(() -> act.startActivity(Intent.createChooser(new Intent(Intent.ACTION_SEND).setType("image/jpeg")
                    .putExtra(Intent.EXTRA_STREAM, f).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION), null)));
        }
        return true;
    }
}
