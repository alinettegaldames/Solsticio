package cl.laciudadnoseenfria.solsticio;

import android.webkit.WebView;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    // Avisa al juego cuando la app sale de pantalla o vuelve, para pausar y reanudar el sonido.
    @Override
    public void onPause() {
        notifyGame("solsticio-pause");
        super.onPause();
    }

    @Override
    public void onResume() {
        super.onResume();
        notifyGame("solsticio-resume");
    }

    @Override
    public void onStop() {
        notifyGame("solsticio-pause");
        super.onStop();
    }

    @Override
    public void onDestroy() {
        notifyGame("solsticio-pause");
        super.onDestroy();
    }

    private void notifyGame(String event) {
        if (getBridge() == null) return;
        WebView web = getBridge().getWebView();
        if (web != null) web.evaluateJavascript("window.dispatchEvent(new Event('" + event + "'))", null);
    }
}
