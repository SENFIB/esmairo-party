package __PK__;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Intent;
import android.content.pm.ServiceInfo;
import android.os.Build;
import android.os.IBinder;

/* Foreground service required on Android 14+ before MediaProjection.createVirtualDisplay. */
public class ScreenShareService extends Service {
  public static volatile boolean running = false;

  @Override public IBinder onBind(Intent i) { return null; }

  @Override public int onStartCommand(Intent in, int flags, int id) {
    Notification.Builder b;
    try {
      if (Build.VERSION.SDK_INT >= 26) {
        NotificationManager nm = (NotificationManager) getSystemService(NOTIFICATION_SERVICE);
        nm.createNotificationChannel(new NotificationChannel("senparty_screen", "SENParty", NotificationManager.IMPORTANCE_LOW));
        b = new Notification.Builder(this, "senparty_screen");
      } else {
        b = new Notification.Builder(this);
      }
      Intent li = getPackageManager().getLaunchIntentForPackage(getPackageName());
      if (li != null) b.setContentIntent(PendingIntent.getActivity(this, 0, li, PendingIntent.FLAG_IMMUTABLE));
      b.setContentTitle("SENParty").setContentText("Screen sharing").setSmallIcon(android.R.drawable.ic_menu_view).setOngoing(true);
      if (Build.VERSION.SDK_INT >= 29) {
        startForeground(7788, b.build(), ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PROJECTION);
      } else {
        startForeground(7788, b.build());
      }
      running = true;
    } catch (Throwable t) {
      running = false;
    }
    return START_NOT_STICKY;
  }

  @Override public void onDestroy() {
    running = false;
    try { stopForeground(true); } catch (Throwable t) {}
    super.onDestroy();
  }
}
