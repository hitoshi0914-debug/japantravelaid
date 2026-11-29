package com.yamaguchi.japantravelaid;

import android.net.Uri;
import android.os.Bundle;
import android.util.DisplayMetrics;
import android.view.View;
import android.view.ViewGroup;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;
import com.getcapacitor.BridgeActivity;
import com.google.android.gms.ads.AdRequest;
import com.google.android.gms.ads.AdSize;
import com.google.android.gms.ads.AdView;
import com.google.android.gms.ads.MobileAds;
import com.google.android.ump.ConsentInformation;
import com.google.android.ump.ConsentRequestParameters;
import com.google.android.ump.UserMessagingPlatform;
import java.util.concurrent.atomic.AtomicBoolean;
import java.util.regex.Pattern;

public class MainActivity extends BridgeActivity {

    // 広告を出さない画面: 喫煙所の地図（/<言語>/smoking/）。地域ページ（/smoking/<地域>/）には出す。
    private static final Pattern NO_AD_PATH = Pattern.compile("^/[^/]+/smoking/(index\\.html)?$");

    private FrameLayout adBox;
    private AdView adView;
    private ConsentInformation consent;
    private final AtomicBoolean adsStarted = new AtomicBoolean(false);
    private volatile boolean adAllowedHere = true;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        // サイトはページごとの HTML（/en/medicine/ → en/medicine/index.html）なので、そのとおりに開く。
        bridge.setWebViewClient(new PagesWebViewClient(bridge, this::onPageChanged));
        addAdBox();
        bridge.getWebView().addJavascriptInterface(new AdsJs(), "JTAAds");
        requestConsent();
    }

    // 広告はページの下に別の枠として置く（ページに重ねない。カードの返事ボタンを隠さないように）。
    private void addAdBox() {
        WebView web = bridge.getWebView();
        ViewGroup parent = (ViewGroup) web.getParent();
        int index = parent.indexOfChild(web);
        ViewGroup.LayoutParams params = web.getLayoutParams();
        parent.removeView(web);

        LinearLayout column = new LinearLayout(this);
        column.setOrientation(LinearLayout.VERTICAL);
        column.addView(web, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, 0, 1f));

        adBox = new FrameLayout(this);
        adBox.setBackgroundColor(0xFFFFFFFF);
        adBox.setVisibility(View.GONE);
        ViewCompat.setOnApplyWindowInsetsListener(adBox, (v, insets) -> {
            Insets bars = insets.getInsets(WindowInsetsCompat.Type.systemBars());
            v.setPadding(0, 0, 0, bars.bottom);
            return insets;
        });
        column.addView(adBox, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT));
        parent.addView(column, index, params);
    }

    // 同意（EU などで必要な広告の同意画面、UMP）。同意が要らない国ではすぐに広告を始める。
    private void requestConsent() {
        consent = UserMessagingPlatform.getConsentInformation(this);
        ConsentRequestParameters params = new ConsentRequestParameters.Builder().build();
        consent.requestConsentInfoUpdate(
            this,
            params,
            () -> UserMessagingPlatform.loadAndShowConsentFormIfRequired(this, error -> startAdsIfAllowed()),
            error -> startAdsIfAllowed()
        );
        // 前回の同意が残っていれば、確認の結果を待たずに始める。
        startAdsIfAllowed();
    }

    private void startAdsIfAllowed() {
        if (!consent.canRequestAds() || !adsStarted.compareAndSet(false, true)) return;
        new Thread(() -> {
            MobileAds.initialize(this, status -> {});
            runOnUiThread(this::loadBanner);
        }).start();
    }

    private void loadBanner() {
        adView = new AdView(this);
        adView.setAdUnitId(BuildConfig.ADMOB_BANNER_ID);
        DisplayMetrics m = getResources().getDisplayMetrics();
        int widthDp = (int) (m.widthPixels / m.density);
        adView.setAdSize(AdSize.getCurrentOrientationAnchoredAdaptiveBannerAdSize(this, widthDp));
        adBox.addView(adView, new FrameLayout.LayoutParams(
            ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT, android.view.Gravity.CENTER_HORIZONTAL));
        adView.loadAd(new AdRequest.Builder().build());
        updateAdBox();
    }

    // ページが変わるたびに呼ばれる（PagesWebViewClient から）。
    private void onPageChanged(Uri url) {
        String path = url.getPath();
        adAllowedHere = path == null || !NO_AD_PATH.matcher(path).matches();
        runOnUiThread(this::updateAdBox);
    }

    private void updateAdBox() {
        if (adBox == null) return;
        adBox.setVisibility(adView != null && adAllowedHere ? View.VISIBLE : View.GONE);
    }

    @Override
    public void onPause() {
        if (adView != null) adView.pause();
        super.onPause();
    }

    @Override
    public void onResume() {
        super.onResume();
        if (adView != null) adView.resume();
    }

    @Override
    public void onDestroy() {
        if (adView != null) adView.destroy();
        super.onDestroy();
    }

    // プライバシーポリシーの「広告の設定」ボタンから呼ぶ（window.JTAAds）。
    private final class AdsJs {
        @JavascriptInterface
        public boolean hasPrivacyOptions() {
            return consent != null
                && consent.getPrivacyOptionsRequirementStatus() == ConsentInformation.PrivacyOptionsRequirementStatus.REQUIRED;
        }

        @JavascriptInterface
        public void showPrivacyOptions() {
            runOnUiThread(() -> UserMessagingPlatform.showPrivacyOptionsForm(MainActivity.this, error -> startAdsIfAllowed()));
        }
    }
}
