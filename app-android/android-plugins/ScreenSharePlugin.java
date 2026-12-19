package __PK__;

import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import android.graphics.Bitmap;
import android.graphics.PixelFormat;
import android.hardware.display.DisplayManager;
import android.hardware.display.VirtualDisplay;
import android.media.Image;
import android.media.ImageReader;
import android.media.projection.MediaProjection;
import android.media.projection.MediaProjectionManager;
import android.os.Build;
import android.os.Handler;
import android.os.HandlerThread;
import android.os.Looper;
import android.os.SystemClock;
import android.util.Base64;
import android.util.DisplayMetrics;
import android.view.WindowManager;

import androidx.activity.result.ActivityResult;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;

import java.io.ByteArrayOutputStream;
import java.nio.ByteBuffer;

/**
 * Android screen sharing for SENParty.
 * MediaProjection frames -> JPEG (base64) -> JS canvas -> canvas.captureStream() -> WebRTC.
 */
@CapacitorPlugin(name = "ScreenShare")
public class ScreenSharePlugin extends Plugin {

  private static final int FPS = 8;
  private static final int MAX_W = 720;
  private static final int QUALITY = 55;

  private MediaProjection projection;
  private VirtualDisplay display;
  private ImageReader reader;
  private HandlerThread thread;
  private Handler handler;
  private Bitmap frame;
  private int vw = 720;
  private int vh = 1280;
  private long lastSent = 0;
  private boolean closing = false;
  private final Handler main = new Handler(Looper.getMainLooper());

  private final ImageReader.OnImageAvailableListener onFrame = new ImageReader.OnImageAvailableListener() {
    @Override public void onImageAvailable(ImageReader r) {
      Image im = null;
      try {
        im = r.acquireLatestImage();
      } catch (Throwable t) {
        return;
      }
      if (im == null) return;
      long now = SystemClock.elapsedRealtime();
      if (now - lastSent < (1000 / FPS)) {
        try { im.close(); } catch (Throwable t) {}
        return;
      }
      lastSent = now;
      try {
        Image.Plane plane = im.getPlanes()[0];
        ByteBuffer buf = plane.getBuffer();
        buf.rewind();
        int rowStride = plane.getRowStride();
        int px = rowStride / 4;
        if (px < vw) px = vw;
        if (buf.capacity() < px * vh * 4) {
          try { im.close(); } catch (Throwable t) {}
          return;
        }
        if (frame == null || frame.getWidth() != px || frame.getHeight() != vh) {
          if (frame != null) frame.recycle();
          frame = Bitmap.createBitmap(px, vh, Bitmap.Config.ARGB_8888);
        }
        frame.copyPixelsFromBuffer(buf);
        Bitmap out = (px != vw) ? Bitmap.createBitmap(frame, 0, 0, vw, vh) : frame;
        ByteArrayOutputStream bo = new ByteArrayOutputStream();
        out.compress(Bitmap.CompressFormat.JPEG, QUALITY, bo);
        if (out != frame) out.recycle();
        final String b64 = Base64.encodeToString(bo.toByteArray(), Base64.NO_WRAP);
        main.post(new Runnable() {
          @Override public void run() {
            try {
              JSObject data = new JSObject();
              data.put("d", b64);
              notifyListeners("frame", data);
            } catch (Throwable t) {
              /* bridge may be gone */
            }
          }
        });
      } catch (Throwable t) {
        /* a single bad frame must never kill the stream */
      } finally {
        try { im.close(); } catch (Throwable t) {}
      }
    }
  };

  @PluginMethod
  public void start(final PluginCall call) {
    if (projection != null) {
      call.resolve();
      return;
    }
    MediaProjectionManager mpm = (MediaProjectionManager) getContext().getSystemService(Context.MEDIA_PROJECTION_SERVICE);
    if (mpm == null) {
      call.reject("no_service");
      return;
    }
    try {
      startActivityForResult(call, mpm.createScreenCaptureIntent(), "onCapture");
    } catch (Throwable t) {
      call.reject("no_intent");
    }
  }

  @ActivityCallback
  private void onCapture(PluginCall call, ActivityResult result) {
    if (call == null) return;
    if (result == null || result.getResultCode() != Activity.RESULT_OK || result.getData() == null) {
      call.reject("denied");
      return;
    }
    try {
      Context ctx = getContext();
      Intent svc = new Intent(ctx, ScreenShareService.class);
      if (Build.VERSION.SDK_INT >= 26) ctx.startForegroundService(svc);
      else ctx.startService(svc);
      long t0 = SystemClock.elapsedRealtime();
      while (!ScreenShareService.running && SystemClock.elapsedRealtime() - t0 < 2000) {
        try { Thread.sleep(60); } catch (InterruptedException e) { break; }
      }
      MediaProjectionManager mpm = (MediaProjectionManager) ctx.getSystemService(Context.MEDIA_PROJECTION_SERVICE);
      projection = mpm.getMediaProjection(result.getResultCode(), result.getData());
      if (projection == null) {
        call.reject("no_projection");
        return;
      }
      projection.registerCallback(new MediaProjection.Callback() {
        @Override public void onStop() {
          teardown(false);
        }
      }, new Handler(Looper.getMainLooper()));

      DisplayMetrics dm = new DisplayMetrics();
      try {
        WindowManager wm = (WindowManager) ctx.getSystemService(Context.WINDOW_SERVICE);
        wm.getDefaultDisplay().getRealMetrics(dm);
      } catch (Throwable t) {
        dm.widthPixels = MAX_W;
        dm.heightPixels = 1280;
        dm.densityDpi = 320;
      }
      int sw = dm.widthPixels > 0 ? dm.widthPixels : MAX_W;
      int sh = dm.heightPixels > 0 ? dm.heightPixels : 1280;
      float scale = sw > MAX_W ? (MAX_W / (float) sw) : 1f;
      vw = Math.max(2, Math.round(sw * scale));
      vh = Math.max(2, Math.round(sh * scale));

      thread = new HandlerThread("senparty-screen");
      thread.start();
      handler = new Handler(thread.getLooper());
      reader = ImageReader.newInstance(vw, vh, PixelFormat.RGBA_8888, 2);
      reader.setOnImageAvailableListener(onFrame, handler);
      display = projection.createVirtualDisplay("senparty", vw, vh, dm.densityDpi,
          DisplayManager.VIRTUAL_DISPLAY_FLAG_AUTO_MIRROR, reader.getSurface(), null, handler);

      JSObject ok = new JSObject();
      ok.put("width", vw);
      ok.put("height", vh);
      call.resolve(ok);
    } catch (Throwable t) {
      teardown(true);
      call.reject("fail");
    }
  }

  @PluginMethod
  public void stop(PluginCall call) {
    teardown(true);
    call.resolve();
  }

  private void teardown(boolean stopService) {
    if (closing) return;
    closing = true;
    try {
      if (display != null) display.release();
    } catch (Throwable t) {}
    display = null;
    try {
      if (reader != null) reader.close();
    } catch (Throwable t) {}
    reader = null;
    MediaProjection mp = projection;
    projection = null;
    if (mp != null) {
      try { mp.stop(); } catch (Throwable t) {}
    }
    if (thread != null) {
      try { thread.quitSafely(); } catch (Throwable t) {}
      thread = null;
      handler = null;
    }
    if (frame != null) {
      try { frame.recycle(); } catch (Throwable t) {}
      frame = null;
    }
    if (stopService) {
      try { getContext().stopService(new Intent(getContext(), ScreenShareService.class)); } catch (Throwable t) {}
    }
    closing = false;
    main.post(new Runnable() {
      @Override public void run() {
        try { notifyListeners("stopped", new JSObject()); } catch (Throwable t) {}
      }
    });
  }
}
