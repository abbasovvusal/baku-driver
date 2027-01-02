package io.github.abbasovvusal.bakusurucusu;

import android.annotation.SuppressLint;
import android.content.Context;
import android.content.res.Resources;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.ImageDecoder;
import android.graphics.Paint;
import android.graphics.RectF;
import android.view.MotionEvent;
import android.view.View;

import java.io.IOException;

/** The opening picture (Baku, rendered from the game) with the game's name. Covers the page until the garage is ready. */
final class OpeningView extends View {
    private final Paint paint = new Paint(Paint.FILTER_BITMAP_FLAG);
    private final RectF box = new RectF();
    private volatile Bitmap picture;
    private volatile Bitmap title;

    OpeningView(Context c) {
        super(c);
        setContentDescription(c.getString(R.string.app_name));
        new Thread(new Loader(this, c.getResources())).start();
    }

    /** Reads the pictures away from the main thread, so that the page starts loading at once. */
    private static final class Loader implements Runnable {
        private final OpeningView view;
        private final Resources res;

        Loader(OpeningView view, Resources res) {
            this.view = view;
            this.res = res;
        }

        @Override
        public void run() {
            int longSide = Math.max(res.getDisplayMetrics().widthPixels, res.getDisplayMetrics().heightPixels);
            try {
                view.title = ImageDecoder.decodeBitmap(ImageDecoder.createSource(res, R.drawable.opening_title));
                view.picture = ImageDecoder.decodeBitmap(ImageDecoder.createSource(res, R.drawable.opening), (d, info, s) -> {
                    // The file is 3840 x 2160; no more pixels are kept in memory than the screen can show.
                    int w = Math.min(info.getSize().getWidth(), Math.max(1280, longSide));
                    d.setTargetSize(w, Math.round(w * info.getSize().getHeight() / (float) info.getSize().getWidth()));
                });
                view.postInvalidate();
            } catch (IOException e) {
                // the plum background stays
            }
        }
    }

    @Override
    protected void onDraw(Canvas c) {
        c.drawColor(Color.rgb(0x2b, 0x10, 0x38));
        float w = getWidth(), h = getHeight();
        if (picture == null || title == null || w == 0 || h == 0) return;
        float s = Math.max(w / picture.getWidth(), h / picture.getHeight());
        float pw = picture.getWidth() * s, ph = picture.getHeight() * s;
        box.set((w - pw) / 2, (h - ph) / 2, (w + pw) / 2, (h + ph) / 2);
        c.drawBitmap(picture, null, box, paint);
        // Over the sky: top right when wide, top centre when upright.
        boolean wide = w > h;
        float th = wide ? h * .36f : w * .8f * title.getHeight() / title.getWidth();
        float tw = th * title.getWidth() / title.getHeight();
        float x = wide ? w - tw - w * .05f : (w - tw) / 2, y = h * (wide ? .05f : .08f);
        box.set(x, y, x + tw, y + th);
        c.drawBitmap(title, null, box, paint);
    }

    /** Nothing under the picture can be pressed by accident. */
    @Override
    @SuppressLint("ClickableViewAccessibility")
    public boolean onTouchEvent(MotionEvent e) {
        return true;
    }
}
