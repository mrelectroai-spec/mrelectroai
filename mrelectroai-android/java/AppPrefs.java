package com.mrelectroai.app;

import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;

import androidx.core.app.NotificationManagerCompat;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.google.android.gms.auth.blockstore.Blockstore;
import com.google.android.gms.auth.blockstore.BlockstoreClient;
import com.google.android.gms.auth.blockstore.DeleteBytesRequest;
import com.google.android.gms.auth.blockstore.RetrieveBytesRequest;
import com.google.android.gms.auth.blockstore.RetrieveBytesResponse;
import com.google.android.gms.auth.blockstore.StoreBytesData;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.Collections;

/** إعدادات التطبيق من صفحة الإعدادات: تشغيل/تسكير الإشعارات، رقم النسخة، إعدادات التلفون. */
@CapacitorPlugin(name = "AppPrefs")
public class AppPrefs extends Plugin {

    static boolean notifOn(Context c) {
        return c.getSharedPreferences("news", Context.MODE_PRIVATE).getBoolean("on", true);
    }

    @PluginMethod
    public void get(PluginCall call) {
        Context c = getContext();
        JSObject r = new JSObject();
        r.put("notif", notifOn(c));
        r.put("system", NotificationManagerCompat.from(c).areNotificationsEnabled());
        String v = "";
        try { v = c.getPackageManager().getPackageInfo(c.getPackageName(), 0).versionName; } catch (Exception ignored) { }
        r.put("version", v);
        call.resolve(r);
    }

    @PluginMethod
    public void setNotif(PluginCall call) {
        Context c = getContext();
        boolean on = Boolean.TRUE.equals(call.getBoolean("on", true));
        SharedPreferences sp = c.getSharedPreferences("news", Context.MODE_PRIVATE);
        sp.edit().putBoolean("on", on).apply();
        if (on) {
            NewsWorker.schedule(c);
            if (Build.VERSION.SDK_INT >= 33 && getActivity() != null &&
                    getActivity().checkSelfPermission("android.permission.POST_NOTIFICATIONS") != android.content.pm.PackageManager.PERMISSION_GRANTED) {
                getActivity().requestPermissions(new String[]{"android.permission.POST_NOTIFICATIONS"}, 72);
            }
        }
        JSObject r = new JSObject();
        r.put("notif", on);
        r.put("system", NotificationManagerCompat.from(c).areNotificationsEnabled());
        call.resolve(r);
    }

    /** اشتراك هالتلفون بقناة إشعارات خاصة فيه (متلاً قبول طلب هدية). */
    @PluginMethod
    public void sub(PluginCall call) {
        String t = call.getString("topic", "");
        if (t != null && t.matches("[A-Za-z0-9_\\-]{3,60}")) {
            try { com.google.firebase.messaging.FirebaseMessaging.getInstance().subscribeToTopic(t); } catch (Exception ignored) { }
        }
        call.resolve();
    }

    @PluginMethod
    public void openSettings(PluginCall call) {
        Context c = getContext();
        Intent i;
        if (Build.VERSION.SDK_INT >= 26) {
            i = new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(Settings.EXTRA_APP_PACKAGE, c.getPackageName());
        } else {
            i = new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:" + c.getPackageName()));
        }
        i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        try { c.startActivity(i); } catch (Exception ignored) { }
        call.resolve();
    }

    /**
     * كود التلفون: ما بيتغيّر إذا انحذف التطبيق ورجع نزل (بيتغيّر بس بالفورمات). بيطلع مشفّر (SHA-256)، ورقم الجهاز نفسو ما بيترك التلفون.
     * لشي واحد بس: ما تنعاد تجربة المحاكيات. الموقع بيبعتو لحالو، بلا اسم ولا رقم ولا حساب (سياسة Google Play).
     */
    @PluginMethod
    public void phoneId(PluginCall call) {
        JSObject r = new JSObject();
        String id = "";
        try {
            String a = Settings.Secure.getString(getContext().getContentResolver(), Settings.Secure.ANDROID_ID);
            if (a != null && a.length() >= 8) {
                StringBuilder b = new StringBuilder();
                for (byte x : MessageDigest.getInstance("SHA-256").digest(("mrelectroai:" + a).getBytes(StandardCharsets.UTF_8))) b.append(String.format("%02x", x & 0xff));
                id = b.toString();
            }
        } catch (Exception ignored) { }
        r.put("id", id);
        call.resolve(r);
    }

    private static final String KEPT = "mea_session";

    /** كود الدخول بـ Google Block Store: إذا الـ Backup شغّال بيرجع بعد حذف التطبيق، فبيفوت لحالو على حسابو. فاضي = منمحيه. */
    @PluginMethod
    public void keep(PluginCall call) {
        String v = call.getString("v", "");
        try {
            BlockstoreClient c = Blockstore.getClient(getContext());
            if (v == null || !v.matches("[0-9a-f]{64}")) {
                c.deleteBytes(new DeleteBytesRequest.Builder().setKeys(Collections.singletonList(KEPT)).build());
            } else {
                byte[] b = v.getBytes(StandardCharsets.UTF_8);
                c.isEndToEndEncryptionAvailable()
                    .addOnSuccessListener(e2e -> c.storeBytes(new StoreBytesData.Builder().setKey(KEPT).setBytes(b).setShouldBackupToCloud(Boolean.TRUE.equals(e2e)).build()))
                    .addOnFailureListener(e -> c.storeBytes(new StoreBytesData.Builder().setKey(KEPT).setBytes(b).build()));
            }
        } catch (Exception ignored) { }
        call.resolve();
    }

    @PluginMethod
    public void kept(PluginCall call) {
        try {
            Blockstore.getClient(getContext())
                .retrieveBytes(new RetrieveBytesRequest.Builder().setKeys(Collections.singletonList(KEPT)).build())
                .addOnSuccessListener(res -> {
                    RetrieveBytesResponse.BlockstoreData d = res.getBlockstoreDataMap().get(KEPT);
                    sayKept(call, d == null ? "" : new String(d.getBytes(), StandardCharsets.UTF_8));
                })
                .addOnFailureListener(e -> sayKept(call, ""));
        } catch (Exception e) { sayKept(call, ""); }
    }

    private static void sayKept(PluginCall call, String v) {
        JSObject r = new JSObject();
        r.put("v", v);
        call.resolve(r);
    }
}
