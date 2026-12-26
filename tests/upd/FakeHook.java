package com.mrelectroai.app;
import android.app.Activity; import android.os.Handler; import android.os.Looper; import android.util.Log;
import com.google.android.gms.tasks.Tasks; import com.google.android.play.core.appupdate.AppUpdateManager; import com.google.android.play.core.appupdate.testing.FakeAppUpdateManager;
/** للفحص بس: Google Play وهمي عندو نسخة 99 */
class FakeHook {
    static AppUpdateManager create(Activity a) {
        final String mode = String.valueOf(a.getIntent().getStringExtra("mode"));
        final FakeAppUpdateManager f = new FakeAppUpdateManager(a); f.setUpdateAvailable(99);
        final Handler h = new Handler(Looper.getMainLooper()); final int[] st = {0};
        h.postDelayed(new Runnable() { public void run() {
            if (st[0] == 0 && f.isConfirmationDialogVisible() && !mode.equals("later")) { st[0] = 1; Log.i("UPDT", "ACCEPT"); f.userAcceptsUpdate(); f.downloadStarts(); h.postDelayed(f::downloadCompletes, 1500); }
            if (st[0] == 1 && f.isInstallSplashScreenVisible()) { st[0] = 2; Log.i("UPDT", "INSTALLING"); }
            h.postDelayed(this, 500); } }, 500);
        return (AppUpdateManager) java.lang.reflect.Proxy.newProxyInstance(a.getClassLoader(), new Class<?>[]{AppUpdateManager.class}, (p, m, x) -> {
            if (m.getName().equals("startUpdateFlow")) { Log.i("UPDT", "FLOW " + mode); if (mode.equals("later")) return Tasks.forResult(Activity.RESULT_CANCELED); }
            if (m.getName().equals("getAppUpdateInfo")) Log.i("UPDT", "CHECK " + mode);
            return m.invoke(f, x); });
    }
}
