package com.mrelectroai.app;

import android.app.Activity;
import android.content.Context;
import android.content.SharedPreferences;
import android.view.View;

import androidx.appcompat.app.AlertDialog;

import com.google.android.play.core.appupdate.AppUpdateInfo;
import com.google.android.play.core.appupdate.AppUpdateManager;
import com.google.android.play.core.appupdate.AppUpdateManagerFactory;
import com.google.android.play.core.appupdate.AppUpdateOptions;
import com.google.android.play.core.install.InstallStateUpdatedListener;
import com.google.android.play.core.install.model.AppUpdateType;
import com.google.android.play.core.install.model.InstallStatus;
import com.google.android.play.core.install.model.UpdateAvailability;

/** رسالة «في تحديث جديد» الرسمية من Google Play (In-App Updates).
 *  النوع العادي: فيه يكبس «لاحقًا»، والتحديث بينزل وهو عم يستعمل التطبيق. */
class Updater {
    /** إذا كبس «لاحقًا»: ما منسألو عن نفس النسخة قبل 3 أيام. */
    private static final long LATER = 3L * 24 * 60 * 60 * 1000;

    private final Activity a;
    private AppUpdateManager m;
    private AlertDialog box;
    private boolean asked, notNow;
    private final InstallStateUpdatedListener l = s -> { if (s.installStatus() == InstallStatus.DOWNLOADED) ready(); };

    Updater(Activity a) {
        this.a = a;
        // تلفون بلا Google Play: التطبيق بيكمّل عادي بلا رسالة
        try { m = AppUpdateManagerFactory.create(a); m.registerListener(l); } catch (Exception e) { m = null; }
    }

    /** كل ما ينفتح التطبيق أو يرجعلو. */
    void check() {
        if (m == null) return;
        try { m.getAppUpdateInfo().addOnSuccessListener(this::got); } catch (Exception ignored) { }
    }

    private void got(AppUpdateInfo i) {
        if (i.installStatus() == InstallStatus.DOWNLOADED) { ready(); return; }
        if (asked || a.isFinishing() || i.updateAvailability() != UpdateAvailability.UPDATE_AVAILABLE
                || !i.isUpdateTypeAllowed(AppUpdateType.FLEXIBLE)) return;
        SharedPreferences sp = a.getSharedPreferences("upd", Context.MODE_PRIVATE);
        int v = i.availableVersionCode();
        long ago = System.currentTimeMillis() - sp.getLong("t", 0);
        if (sp.getInt("v", 0) == v && ago >= 0 && ago < LATER) return;
        asked = true;
        try {
            m.startUpdateFlow(i, a, AppUpdateOptions.newBuilder(AppUpdateType.FLEXIBLE).build()).addOnSuccessListener(r -> {
                if (r == Activity.RESULT_CANCELED) sp.edit().putInt("v", v).putLong("t", System.currentTimeMillis()).apply();
            });
        } catch (Exception ignored) { }
    }

    /** نزل التحديث: بدّو إعادة تشغيل ليتركّب. */
    private void ready() {
        if (notNow || a.isFinishing() || a.isDestroyed() || (box != null && box.isShowing())) return;
        try {
            box = new AlertDialog.Builder(a)
                    .setTitle("التحديث جاهز")
                    .setMessage("اكتمل تنزيل النسخة الجديدة من التطبيق. أعد التشغيل الآن لتثبيتها.")
                    .setPositiveButton("إعادة التشغيل", (d, w) -> { try { m.completeUpdate(); } catch (Exception ignored) { } })
                    .setNegativeButton("لاحقًا", (d, w) -> notNow = true)
                    .setOnCancelListener(d -> notNow = true)
                    .create();
            box.show();
            if (box.getWindow() != null) box.getWindow().getDecorView().setLayoutDirection(View.LAYOUT_DIRECTION_RTL);
        } catch (Exception ignored) { }
    }

    void stop() {
        try { if (box != null) box.dismiss(); } catch (Exception ignored) { }
        try { if (m != null) m.unregisterListener(l); } catch (Exception ignored) { }
    }
}
