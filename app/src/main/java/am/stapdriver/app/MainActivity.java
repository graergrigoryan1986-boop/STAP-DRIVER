package am.stapdriver.app;

import android.Manifest;
import android.annotation.SuppressLint;
import android.content.pm.PackageManager;
import android.webkit.PermissionRequest;
import android.webkit.GeolocationPermissions;
import android.app.Activity;
import android.app.AlertDialog;
import android.provider.Settings;
import android.content.DialogInterface;
import android.graphics.Color;
import android.content.Intent;
import android.content.ClipData;
import android.net.Uri;
import android.provider.MediaStore;
import androidx.core.content.FileProvider;
import java.io.File;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebView;
import android.webkit.WebSettings;
import android.webkit.WebViewClient;
import android.webkit.ValueCallback;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.ProgressBar;
import android.widget.TextView;

import java.util.Locale;

public class MainActivity extends Activity {
    private static final String API_URL = "https://stap-driver-api.onrender.com/";
    private static final String CUSTOMER_SITE_URL = "https://stap-driver-site.onrender.com/";
    private WebView webView;
    private ProgressBar progress;
    private LinearLayout errorPanel;
    private ValueCallback<Uri[]> fileChooserCallback;
    private static final int FILE_CHOOSER_REQUEST_CODE = 1001;
    private static final int CAMERA_PERMISSION_REQUEST_CODE = 1002;
    private static final int INITIAL_PERMISSION_REQUEST_CODE = 1003;
    private static final int LOCATION_PERMISSION_REQUEST_CODE = 1004;
    private static final int MEDIA_PERMISSION_REQUEST_CODE = 1005;
    private String[] pendingMediaResources;
    private GeolocationPermissions.Callback pendingGeolocationCallback;
    private String pendingGeolocationOrigin;
    private PermissionRequest pendingCameraPermissionRequest;
    private Uri pendingCameraCaptureUri;
    private WebChromeClient.FileChooserParams pendingFileChooserParams;
    private boolean cameraPermissionRequestInFlight = false;
    private final Handler loadHandler = new Handler(Looper.getMainLooper());
    private Runnable loadTimeout;

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        final int dark = Color.rgb(13, 15, 18);
        final int gold = Color.rgb(211, 177, 112);

        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setBackgroundColor(dark);
        root.setFitsSystemWindows(true);

        progress = new ProgressBar(this, null, android.R.attr.progressBarStyleHorizontal);
        progress.setIndeterminate(true);
        progress.setVisibility(View.VISIBLE);

        webView = new WebView(this);
        webView.setBackgroundColor(dark);
        webView.getSettings().setJavaScriptEnabled(true);
        webView.getSettings().setDomStorageEnabled(true);
        webView.getSettings().setMediaPlaybackRequiresUserGesture(false);
        webView.getSettings().setCacheMode(WebSettings.LOAD_DEFAULT);
        webView.getSettings().setLoadsImagesAutomatically(true);
        webView.getSettings().setOffscreenPreRaster(true);
        webView.setOverScrollMode(View.OVER_SCROLL_NEVER);
        webView.setLayerType(View.LAYER_TYPE_HARDWARE, null);
        webView.getSettings().setJavaScriptCanOpenWindowsAutomatically(false);
        webView.getSettings().setGeolocationEnabled(true);
        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onGeolocationPermissionsShowPrompt(String origin, GeolocationPermissions.Callback callback) {
                runOnUiThread(() -> {
                    Uri uri = Uri.parse(origin);
                    if (!isTrustedCameraOrigin(uri)) { callback.invoke(origin, false, false); return; }
                    boolean fine = checkSelfPermission(Manifest.permission.ACCESS_FINE_LOCATION) == PackageManager.PERMISSION_GRANTED;
                    boolean coarse = checkSelfPermission(Manifest.permission.ACCESS_COARSE_LOCATION) == PackageManager.PERMISSION_GRANTED;
                    if (fine || coarse) { callback.invoke(origin, true, false); }
                    else {
                        if (pendingGeolocationCallback != null) pendingGeolocationCallback.invoke(pendingGeolocationOrigin, false, false);
                        pendingGeolocationCallback = callback;
                        pendingGeolocationOrigin = origin;
                        requestPermissions(new String[]{Manifest.permission.ACCESS_FINE_LOCATION, Manifest.permission.ACCESS_COARSE_LOCATION}, LOCATION_PERMISSION_REQUEST_CODE);
                    }
                });
            }
            @Override
            public void onPermissionRequest(PermissionRequest request) {
                runOnUiThread(() -> {
                    boolean wantsCamera = false;
                    boolean wantsMicrophone = false;
                    for (String resource : request.getResources()) {
                        if (PermissionRequest.RESOURCE_VIDEO_CAPTURE.equals(resource)) wantsCamera = true;
                        if (PermissionRequest.RESOURCE_AUDIO_CAPTURE.equals(resource)) wantsMicrophone = true;
                    }
                    if ((!wantsCamera && !wantsMicrophone) || !isTrustedCameraOrigin(request.getOrigin())) { request.deny(); return; }
                    java.util.ArrayList<String> grantedResources = new java.util.ArrayList<>();
                    java.util.ArrayList<String> missingPermissions = new java.util.ArrayList<>();
                    if (wantsCamera) {
                        grantedResources.add(PermissionRequest.RESOURCE_VIDEO_CAPTURE);
                        if (checkSelfPermission(Manifest.permission.CAMERA) != PackageManager.PERMISSION_GRANTED) missingPermissions.add(Manifest.permission.CAMERA);
                    }
                    if (wantsMicrophone) {
                        grantedResources.add(PermissionRequest.RESOURCE_AUDIO_CAPTURE);
                        if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) missingPermissions.add(Manifest.permission.RECORD_AUDIO);
                    }
                    if (missingPermissions.isEmpty()) {
                        request.grant(grantedResources.toArray(new String[0]));
                    } else {
                        if (pendingCameraPermissionRequest != null) pendingCameraPermissionRequest.deny();
                        pendingCameraPermissionRequest = request;
                        pendingMediaResources = grantedResources.toArray(new String[0]);
                        requestPermissions(missingPermissions.toArray(new String[0]), MEDIA_PERMISSION_REQUEST_CODE);
                    }
                });
            }

            @Override
            public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback, FileChooserParams params) {
                if (fileChooserCallback != null) fileChooserCallback.onReceiveValue(null);
                fileChooserCallback = callback;
                if (params.isCaptureEnabled() && checkSelfPermission(Manifest.permission.CAMERA) != PackageManager.PERMISSION_GRANTED) {
                    pendingFileChooserParams = params;
                    requestCameraPermissionIfNeeded();
                    return true;
                }
                launchFileChooser(params);
                return true;
            }
        });
        webView.setWebViewClient(new WebViewClient() {
            @Override
            public void onPageStarted(WebView view, String url, android.graphics.Bitmap favicon) {
                progress.setVisibility(View.VISIBLE);
                errorPanel.setVisibility(View.GONE);
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                if (loadTimeout != null) loadHandler.removeCallbacks(loadTimeout);
                progress.setVisibility(View.GONE);
                view.evaluateJavascript("(function(){return !!document.body && document.body.innerText.trim().length > 0;})()", value -> {
                    if ("false".equals(value)) showLoadError("Կայքը բացվեց, բայց բովանդակությունը չցուցադրվեց։ Սեղմեք «ԿՐԿԻՆ ՓՈՐՁԵԼ»։");
                });
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri uri=request.getUrl();
                String scheme=uri.getScheme();
                if ("google.navigation".equalsIgnoreCase(scheme)) {
                    openGoogleMapsNavigation(uri.getQueryParameter("q"), uri.toString());
                    return true;
                }
                if ("intent".equalsIgnoreCase(scheme)) {
                    try {
                        Intent mapsIntent=Intent.parseUri(uri.toString(),Intent.URI_INTENT_SCHEME);
                        startActivity(mapsIntent);
                    } catch (Exception failed) {
                        try { startActivity(new Intent(Intent.ACTION_VIEW,Uri.parse("https://www.google.com/maps/"))); }
                        catch (Exception ignored) { }
                    }
                    return true;
                }
                if ("http".equalsIgnoreCase(scheme) || "https".equalsIgnoreCase(scheme)) {
                    String host=uri.getHost()==null?"":uri.getHost().toLowerCase(Locale.ROOT);
                    if ((host.equals("google.com") || host.endsWith(".google.com") || host.equals("maps.google.com"))
                            && uri.getPath()!=null && uri.getPath().startsWith("/maps")) {
                        openGoogleMapsNavigation(uri.getQueryParameter("destination"), uri.toString());
                        return true;
                    }
                    return false;
                }
                return true;
            }

            @Override
            public void onReceivedError(WebView view, WebResourceRequest request, android.webkit.WebResourceError error) {
                if (request.isForMainFrame()) showLoadError("Կայքը չհաջողվեց բեռնել։ Ստուգեք ինտերնետ կապը և կրկին փորձեք։");
            }

            @Override
            public void onReceivedHttpError(WebView view, WebResourceRequest request, android.webkit.WebResourceResponse response) {
                if (request.isForMainFrame() && response.getStatusCode() >= 400) showLoadError("Սերվերի սխալ՝ " + response.getStatusCode() + "։ Փորձեք կրկին։");
            }

            @Override
            public boolean onRenderProcessGone(WebView view, android.webkit.RenderProcessGoneDetail detail) {
                showLoadError("Էջի ցուցադրիչը դադարեցրել է աշխատանքը։ Սեղմեք «ԿՐԿԻՆ ՓՈՐՁԵԼ»։");
                return true;
            }
        });

        errorPanel = new LinearLayout(this);
        errorPanel.setOrientation(LinearLayout.VERTICAL);
        errorPanel.setGravity(Gravity.CENTER);
        errorPanel.setPadding(28, 24, 28, 24);
        errorPanel.setVisibility(View.GONE);

        TextView title = new TextView(this);
        title.setText("Կապը սերվերի հետ հասանելի չէ");
        title.setTextSize(20f);
        title.setGravity(Gravity.CENTER);
        title.setTextColor(Color.WHITE);

        TextView detail = new TextView(this);
        detail.setText("Ստուգեք ինտերնետ կապը և կրկին փորձեք։");
        detail.setTextSize(15f);
        detail.setGravity(Gravity.CENTER);
        detail.setTextColor(Color.LTGRAY);
        detail.setPadding(0, 12, 0, 20);

        Button retry = new Button(this);
        retry.setText("ԿՐԿԻՆ ՓՈՐՁԵԼ");
        retry.setTextColor(dark);
        retry.setBackgroundColor(gold);
        retry.setOnClickListener(v -> loadPlatform());

        errorPanel.addView(title);
        errorPanel.addView(detail);
        errorPanel.addView(retry);

        root.addView(progress, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, 4));
        root.addView(webView, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, 0, 1f));
        root.addView(errorPanel, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, 0, 1f));
        setContentView(root);
        loadPlatform();
        requestInitialPermissions();
    }

    private void requestInitialPermissions() {
        android.content.SharedPreferences prefs = getSharedPreferences("stap_permissions", MODE_PRIVATE);
        if (prefs.getBoolean("initial_permissions_requested", false)) return;
        java.util.ArrayList<String> required = new java.util.ArrayList<>();
        if (android.os.Build.VERSION.SDK_INT >= 33
                && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
            required.add(Manifest.permission.POST_NOTIFICATIONS);
        }
        if (checkSelfPermission(Manifest.permission.CAMERA) != PackageManager.PERMISSION_GRANTED) required.add(Manifest.permission.CAMERA);
        if (checkSelfPermission(Manifest.permission.ACCESS_FINE_LOCATION) != PackageManager.PERMISSION_GRANTED) required.add(Manifest.permission.ACCESS_FINE_LOCATION);
        if (checkSelfPermission(Manifest.permission.ACCESS_COARSE_LOCATION) != PackageManager.PERMISSION_GRANTED) required.add(Manifest.permission.ACCESS_COARSE_LOCATION);
        if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) required.add(Manifest.permission.RECORD_AUDIO);
        if (android.os.Build.VERSION.SDK_INT >= 34) {
            if (checkSelfPermission("android.permission.READ_MEDIA_IMAGES") != PackageManager.PERMISSION_GRANTED) required.add("android.permission.READ_MEDIA_IMAGES");
            if (checkSelfPermission("android.permission.READ_MEDIA_VISUAL_USER_SELECTED") != PackageManager.PERMISSION_GRANTED) required.add("android.permission.READ_MEDIA_VISUAL_USER_SELECTED");
        } else if (android.os.Build.VERSION.SDK_INT >= 33) {
            if (checkSelfPermission("android.permission.READ_MEDIA_IMAGES") != PackageManager.PERMISSION_GRANTED) required.add("android.permission.READ_MEDIA_IMAGES");
        } else if (checkSelfPermission("android.permission.READ_EXTERNAL_STORAGE") != PackageManager.PERMISSION_GRANTED) {
            required.add("android.permission.READ_EXTERNAL_STORAGE");
        }
        prefs.edit().putBoolean("initial_permissions_requested", true).apply();
        if (!required.isEmpty()) requestPermissions(required.toArray(new String[0]), INITIAL_PERMISSION_REQUEST_CODE);
    }

    private void openGoogleMapsNavigation(String destination, String fallbackUrl) {
        String target=destination==null||destination.trim().isEmpty()?"Երևան":destination.trim();
        Uri navigation=Uri.parse("google.navigation:q="+Uri.encode(target)+"&mode=d");
        Intent mapsIntent=new Intent(Intent.ACTION_VIEW,navigation);
        mapsIntent.setPackage("com.google.android.apps.maps");
        try { startActivity(mapsIntent); }
        catch (Exception notInstalled) {
            try { startActivity(new Intent(Intent.ACTION_VIEW,Uri.parse(fallbackUrl))); }
            catch (Exception ignored) {
                try { startActivity(new Intent(Intent.ACTION_VIEW,Uri.parse("market://details?id=com.google.android.apps.maps"))); }
                catch (Exception ignoredAgain) { }
            }
        }
    }

    private boolean isTrustedCameraOrigin(Uri origin) {
        if (origin == null || !"https".equalsIgnoreCase(origin.getScheme())) return false;
        String host = origin.getHost();
        return "stap-driver-api.onrender.com".equalsIgnoreCase(host)
                || "stap-driver-site.onrender.com".equalsIgnoreCase(host);
    }

    private void requestCameraPermissionIfNeeded() {
        if (checkSelfPermission(Manifest.permission.CAMERA) == PackageManager.PERMISSION_GRANTED) {
            cameraPermissionRequestInFlight = false;
            if (pendingCameraPermissionRequest != null) {
                pendingCameraPermissionRequest.grant(new String[]{PermissionRequest.RESOURCE_VIDEO_CAPTURE});
                pendingCameraPermissionRequest = null;
            }
            if (pendingFileChooserParams != null) {
                WebChromeClient.FileChooserParams params = pendingFileChooserParams;
                pendingFileChooserParams = null;
                launchFileChooser(params);
            }
            return;
        }
        if (cameraPermissionRequestInFlight) return;
        android.content.SharedPreferences prefs = getSharedPreferences("stap_permissions", MODE_PRIVATE);
        boolean requestedBefore = prefs.getBoolean("camera_requested", false);
        if (requestedBefore && !shouldShowRequestPermissionRationale(Manifest.permission.CAMERA)) {
            showCameraSettingsDialog();
            return;
        }
        prefs.edit().putBoolean("camera_requested", true).apply();
        cameraPermissionRequestInFlight = true;
        requestPermissions(new String[]{Manifest.permission.CAMERA}, CAMERA_PERMISSION_REQUEST_CODE);
    }

    private void showCameraSettingsDialog() {
        new AlertDialog.Builder(this)
                .setTitle("Տեսախցիկի թույլտվություն")
                .setMessage("Տեսախցիկը մերժված է։ Նկարահանման համար միացրեք Camera թույլտվությունը հավելվածի կարգավորումներում։")
                .setNegativeButton("Փակել", null)
                .setPositiveButton("Բացել կարգավորումները", (dialog, which) -> {
                    Intent intent = new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS,
                            Uri.parse("package:" + getPackageName()));
                    startActivity(intent);
                }).show();
    }

    private void launchFileChooser(WebChromeClient.FileChooserParams params) {
        try {
            Intent contentIntent = params.createIntent();
            Intent chooserIntent = new Intent(Intent.ACTION_CHOOSER);
            chooserIntent.putExtra(Intent.EXTRA_INTENT, contentIntent);
            if (params.isCaptureEnabled()) {
                Intent cameraIntent = new Intent(MediaStore.ACTION_IMAGE_CAPTURE);
                if (cameraIntent.resolveActivity(getPackageManager()) != null) {
                    File pictures = getExternalFilesDir(android.os.Environment.DIRECTORY_PICTURES);
                    if (pictures != null) {
                        File photo = File.createTempFile("stap_camera_", ".jpg", pictures);
                        pendingCameraCaptureUri = FileProvider.getUriForFile(MainActivity.this, getPackageName() + ".fileprovider", photo);
                        cameraIntent.putExtra(MediaStore.EXTRA_OUTPUT, pendingCameraCaptureUri);
                        cameraIntent.setClipData(ClipData.newRawUri("STAP camera photo", pendingCameraCaptureUri));
                        cameraIntent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_GRANT_WRITE_URI_PERMISSION);
                        chooserIntent.putExtra(Intent.EXTRA_INITIAL_INTENTS, new Intent[]{cameraIntent});
                    }
                }
            }
            startActivityForResult(chooserIntent, FILE_CHOOSER_REQUEST_CODE);
        } catch (Exception error) {
            if (fileChooserCallback != null) {
                fileChooserCallback.onReceiveValue(null);
                fileChooserCallback = null;
            }
            pendingCameraCaptureUri = null;
        }
    }

    private void showLoadError(String message) {
        if (progress != null) progress.setVisibility(View.GONE);
        if (errorPanel != null) {
            if (errorPanel.getChildCount() > 1 && errorPanel.getChildAt(1) instanceof TextView) ((TextView) errorPanel.getChildAt(1)).setText(message);
            errorPanel.setVisibility(View.VISIBLE);
        }
    }

    private void loadPlatform() {
        if (loadTimeout != null) loadHandler.removeCallbacks(loadTimeout);
        if (errorPanel != null) errorPanel.setVisibility(View.GONE);
        if (progress != null) progress.setVisibility(View.VISIBLE);
        loadTimeout = () -> showLoadError("Բեռնումը չափազանց երկար է տևում։ Ստուգեք կապը և կրկին փորձեք։");
        loadHandler.postDelayed(loadTimeout, 25000);
        String role = BuildConfig.APP_ROLE.toLowerCase(Locale.ROOT);
        String baseUrl = "customer".equals(role) ? CUSTOMER_SITE_URL : API_URL;
        webView.loadUrl(baseUrl + "?app=" + role + "&v=" + BuildConfig.VERSION_CODE);
    }


    @Override
    public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] grantResults) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
        if (requestCode == INITIAL_PERMISSION_REQUEST_CODE) {
            return;
        }
        if (requestCode == LOCATION_PERMISSION_REQUEST_CODE) {
            boolean granted = false;
            for (int i = 0; i < permissions.length; i++) {
                if ((Manifest.permission.ACCESS_FINE_LOCATION.equals(permissions[i])
                        || Manifest.permission.ACCESS_COARSE_LOCATION.equals(permissions[i]))
                        && grantResults[i] == PackageManager.PERMISSION_GRANTED) granted = true;
            }
            if (pendingGeolocationCallback != null) {
                pendingGeolocationCallback.invoke(pendingGeolocationOrigin, granted, false);
                pendingGeolocationCallback = null;
                pendingGeolocationOrigin = null;
            }
            return;
        }
        if (requestCode == MEDIA_PERMISSION_REQUEST_CODE) {
            boolean granted = grantResults.length > 0;
            for (int result : grantResults) if (result != PackageManager.PERMISSION_GRANTED) granted = false;
            if (pendingCameraPermissionRequest != null) {
                if (granted && pendingMediaResources != null) pendingCameraPermissionRequest.grant(pendingMediaResources);
                else pendingCameraPermissionRequest.deny();
                pendingCameraPermissionRequest = null;
                pendingMediaResources = null;
            }
            return;
        }
        if (requestCode == CAMERA_PERMISSION_REQUEST_CODE) {
            cameraPermissionRequestInFlight = false;
            boolean granted = grantResults.length > 0 && grantResults[0] == PackageManager.PERMISSION_GRANTED;
            if (pendingCameraPermissionRequest != null) {
                if (granted) pendingCameraPermissionRequest.grant(new String[]{PermissionRequest.RESOURCE_VIDEO_CAPTURE});
                else pendingCameraPermissionRequest.deny();
                pendingCameraPermissionRequest = null;
            }
            if (granted && pendingFileChooserParams != null) {
                WebChromeClient.FileChooserParams params = pendingFileChooserParams;
                pendingFileChooserParams = null;
                launchFileChooser(params);
            } else if (!granted && pendingFileChooserParams != null) {
                pendingFileChooserParams = null;
                if (fileChooserCallback != null) {
                    fileChooserCallback.onReceiveValue(null);
                    fileChooserCallback = null;
                }
                if (!shouldShowRequestPermissionRationale(Manifest.permission.CAMERA)) showCameraSettingsDialog();
            }
        }
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (requestCode == FILE_CHOOSER_REQUEST_CODE) {
            if (fileChooserCallback == null) return;
            Uri[] results = WebChromeClient.FileChooserParams.parseResult(resultCode, data);
            if ((results == null || results.length == 0) && resultCode == RESULT_OK && pendingCameraCaptureUri != null) {
                results = new Uri[]{pendingCameraCaptureUri};
            }
            fileChooserCallback.onReceiveValue(results);
            fileChooserCallback = null;
            pendingCameraCaptureUri = null;
        }
    }

    @Override
    public void onBackPressed() {
        if (webView != null && webView.canGoBack()) {
            webView.goBack();
        } else {
            super.onBackPressed();
        }
    }

    @Override
    protected void onDestroy() {
        if (pendingCameraPermissionRequest != null) { pendingCameraPermissionRequest.deny(); pendingCameraPermissionRequest = null; }
        if (pendingGeolocationCallback != null) { pendingGeolocationCallback.invoke(pendingGeolocationOrigin, false, false); pendingGeolocationCallback = null; pendingGeolocationOrigin = null; }
        if (fileChooserCallback != null) { fileChooserCallback.onReceiveValue(null); fileChooserCallback = null; }
        pendingFileChooserParams = null;
        if (loadTimeout != null) loadHandler.removeCallbacks(loadTimeout);
        if (webView != null) webView.destroy();
        super.onDestroy();
    }
}
