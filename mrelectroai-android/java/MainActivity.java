package com.mrelectroai.app;

import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.ViewGroup;
import android.webkit.WebView;

import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;

import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    static final String HOST = "mrelectroai-spec.github.io";

    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(AppPrefs.class);
        super.onCreate(savedInstanceState);
        try {
            getWindow().getDecorView().setBackgroundColor(0xFF070F0D);
            getWindow().setStatusBarColor(0xFF070F0D);
            getWindow().setNavigationBarColor(0xFF070F0D);
        } catch (Exception ignored) { }

        // إذن الإشعارات (أندرويد 13 وطالع)
        if (AppPrefs.notifOn(this) && Build.VERSION.SDK_INT >= 33 &&
                checkSelfPermission("android.permission.POST_NOTIFICATIONS") != PackageManager.PERMISSION_GRANTED) {
            requestPermissions(new String[]{"android.permission.POST_NOTIFICATIONS"}, 71);
        }
        NewsWorker.schedule(this);
        // الإشعارات الفورية: كل التلفونات مشتركة بقناة «all»
        try { com.google.firebase.messaging.FirebaseMessaging.getInstance().subscribeToTopic("all"); } catch (Exception ignored) { }

        WebView wv = getBridge().getWebView();
        // تحديث لحالو: كل ما ينفتح التطبيق منمسح النسخة المحفوظة، فبيجيب آخر نسخة من الموقع
        try { wv.clearCache(false); } catch (Exception ignored) { }
        // الكيبورد: منرفع الصفحة فوقو (مع edge-to-edge أندرويد ما بيصغّر الصفحة لحالو، فكان الكيبورد يغطّي خانة الكتابة)
        ViewCompat.setOnApplyWindowInsetsListener(wv, (v, ins) -> {
            Insets sys = ins.getInsets(WindowInsetsCompat.Type.systemBars() | WindowInsetsCompat.Type.displayCutout());
            Insets ime = ins.getInsets(WindowInsetsCompat.Type.ime());
            ViewGroup.MarginLayoutParams lp = (ViewGroup.MarginLayoutParams) v.getLayoutParams();
            lp.leftMargin = sys.left; lp.rightMargin = sys.right; lp.topMargin = sys.top;
            lp.bottomMargin = Math.max(sys.bottom, ime.bottom);
            v.setLayoutParams(lp);
            return WindowInsetsCompat.CONSUMED;
        });
        ViewCompat.requestApplyInsets(wv);
        // ملفات PDF وغيرها: بتنفتح برّا التطبيق لتنزل عالتلفون
        // سياسة Google Play: التطبيق ما بينزّل ولا بيفتح أي ملف APK (تطبيقات من برّا المتجر)
        wv.setDownloadListener((url, ua, cd, mime, len) -> {
            if (isApk(url, mime, cd)) return;
            openOutside(url);
        });
        handle(getIntent());
    }

    private Updater upd;
    private long pausedAt = 0;

    @Override
    public void onPause() {
        super.onPause();
        pausedAt = System.currentTimeMillis();
    }

    @Override
    public void onResume() {
        super.onResume();
        // إذا رجع عالتطبيق بعد أكتر من 20 دقيقة: منجيب آخر نسخة
        if (pausedAt > 0 && System.currentTimeMillis() - pausedAt > 20 * 60 * 1000) {
            try { WebView w = getBridge().getWebView(); w.clearCache(false); w.reload(); } catch (Exception ignored) { }
        }
        pausedAt = 0;
        // كل ما يرجع عالتطبيق منشيّك عالإشعارات الجديدة دغري
        try { NewsWorker.schedule(this); } catch (Exception ignored) { }
        // نسخة جديدة على Google Play؟
        if (upd == null) upd = new Updater(this);
        upd.check();
    }

    @Override
    public void onDestroy() {
        if (upd != null) upd.stop();
        super.onDestroy();
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        handle(intent);
    }

    private void handle(Intent i) {
        if (i == null) return;
        // رابط تفعيل المفتاح: mrelectroai://open?key=MEA-XXXX-XXXX
        Uri d = i.getData();
        if (d != null && "mrelectroai".equals(d.getScheme())) {
            i.setData(null);
            String key = d.getQueryParameter("key");
            String path = d.getQueryParameter("go");
            String go;
            if (key != null && !key.isEmpty()) go = "https://" + HOST + "/mrelectroai/app/?key=" + Uri.encode(key) + "#books";
            // صفحة انفتحت بالمتصفّح (QR الكتاب): منفتحها هون جوّا التطبيق
            else if (path != null && path.matches("[\\w\\-/.?#=&%+]*") && !path.contains("..")) go = "https://" + HOST + "/mrelectroai/" + path.replaceFirst("^/+", "");
            else go = "https://" + HOST + "/mrelectroai/app/";
            final WebView w0 = getBridge().getWebView();
            w0.postDelayed(() -> w0.loadUrl(go), 400);
            return;
        }
        final String u = i.getStringExtra("open");
        if (u == null || u.isEmpty()) return;
        i.removeExtra("open");
        Uri p = Uri.parse(u);
        if (p.getHost() != null && !HOST.equals(p.getHost())) { openOutside(u); return; }
        final WebView wv = getBridge().getWebView();
        wv.postDelayed(() -> wv.loadUrl(u), 400);
    }

    static boolean isApk(String url, String mime, String cd) {
        String u = url == null ? "" : url.toLowerCase();
        int q = u.indexOf('?'); if (q >= 0) u = u.substring(0, q);
        int h = u.indexOf('#'); if (h >= 0) u = u.substring(0, h);
        if (u.endsWith(".apk") || u.endsWith(".xapk") || u.endsWith(".apks")) return true;
        if (mime != null && mime.toLowerCase().contains("android.package-archive")) return true;
        return cd != null && cd.toLowerCase().contains(".apk");
    }

    private void openOutside(String url) {
        if (isApk(url, null, null)) return;
        try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url))); } catch (Exception ignored) { }
    }
}
